# Atlas Human · 3D Anatomy Workbench

**An offline desktop atlas for exploring, dissecting, and studying human anatomy.** Inspect 250 selectable structures across nine layers, peel away what obscures your view, and test your recall with the model in front of you. The desktop edition bundles the atlas and opens in its own window. It needs no browser tab, local web server, account, or network connection to run.

![Atlas Human running in its native Linux desktop window, with skeletal, cardiovascular, and respiratory layers visible.](screenshots/atlas-native.webp)

[Install](#install) · [Take a tour](#take-a-tour) · [Controls](#controls) · [Build from source](#build-from-source) · [Troubleshooting](#troubleshooting) · [Model credits](#data-credits-and-limitations)

## Install

| Platform | Target | Installer or bundle |
| --- | --- | --- |
| Linux | 64-bit Intel/AMD, GTK 3 and WebKitGTK 4.1 | Debian package or portable tarball |
| Windows | Windows 11 on 64-bit Intel/AMD, WebView2 | Per-user NSIS setup executable |
| macOS | macOS 13.3 or later, Intel and Apple silicon | Universal DMG containing Atlas Human.app |

The [Desktop builds workflow](https://github.com/tbwcheatwood-hue/Atlas-Human/actions/workflows/desktop-build.yml) has a platform-specific artifact for each successful job. GitHub may require sign-in to download Actions artifacts. These are development builds: the Windows installer is unsigned, and the Mac bundle is ad-hoc signed, not Apple-notarized. Prefer builds you produced yourself or trust. Packaging does not replace testing on your OS and graphics hardware.

### Windows

Extract the Windows artifact and run the setup executable. Open **Atlas Human** from Start, or select the installer’s desktop shortcut option if offered. The installer includes an offline WebView2 runtime installer for systems that need it.

### macOS

Open the universal DMG, move **Atlas Human.app** to **Applications**, then open it there. For a desktop shortcut, create a Finder alias and place that alias on your desktop. To use the original without dragging an alias, pin it to the Dock.

### Linux

The Linux edition requires a graphical desktop with WebGL 2 support. If you already have the package, continue below; if you only have the repository, see [Build from source](#build-from-source).

### Debian or Ubuntu

From the directory containing the built `.deb`:

```sh
sudo apt install ./atlas-human_0.2.0_amd64.deb
atlas-human-create-shortcut
```

Run the second command **as your normal user**, without `sudo`. It creates `Atlas-Human.desktop` in your configured desktop folder. The package also adds **Atlas Human** to your application menu, and you can start it from a terminal with `atlas-human`.

### Portable, per-user installation

If GTK 3 and WebKitGTK 4.1 are already installed, the portable archive can install the app and shortcuts without administrator privileges:

```sh
tar -xzf atlas-human-linux-amd64.tar.gz
cd atlas-human-linux-amd64
./install-for-me.sh
```

The script installs into `~/.local/opt/atlas-human` and creates app-menu and desktop launchers. It refuses to overwrite an existing installation or shortcut. To run the extracted bundle without installing shortcuts, use `./atlas-human` from that folder.

## Take a tour

### 1. Find a structure and build a view

The **Body Index** groups the atlas into skeletal, muscular, cardiovascular, respiratory, nervous, digestive, urinary, skin, and other-organ layers. Toggle a layer to show its structures. The desktop bundle contains all nine layers; the viewer loads each one only when you need it.

Search by anatomical name, common alias, Latin name where available, or system. Search tolerates common typos: try `fmeur` or `lien`. Select a result to fly the camera to it and open the inspector. Double-click a mesh to center the orbit on that structure and fade the surroundings. Select **Show context** to restore the surrounding view.

The inspector provides a function note for every structure. Entries also include blood supply, innervation, origin and insertion, and Latin terminology where documented and applicable. Follow **Related structures** to keep exploring, or star a structure to find it again under **Saved**.

### 2. Dissect the model

![Dissection view in Atlas Human, showing a sagittal cut with the heart selected and ghosting enabled on the skeletal layer.](screenshots/dissection.webp)

- **Ghost a layer** to keep a translucent reference in view while you inspect deeper structures. Alt-click favors the ghosted surface when picking.
- **Hide** a selected structure to peel it away without removing the rest of its system. **Undo hide** restores the most recent hidden structure. **Reset all** restores the starting arrangement without deleting bookmarks.
- Enable one or more **Sagittal**, **Axial**, or **Coronal** planes. Each slider moves its plane; **Flip** keeps the other side. The clipping planes reveal model surfaces. They do not generate filled cross-sections, internal tissue texture, or imaging slices.
- Use **Exploded view** to separate overlapping layers. Choose **By system** for a layer overview or **By structure** for individual offsets. Return it to zero to restore the anatomical positions.

### 3. Practice with Pin & Identify

![Pin and Identify quiz in the native desktop edition, with an isolated highlighted respiratory structure and multiple-choice answers.](screenshots/study.webp)

Turn on the layers you want to study, then open **Pin & Identify**. The app picks from the currently visible structures, highlights one at a time, and records your score for that round. Choose **Explore atlas** to return to the prior view.

## Controls

| Action | Control |
| --- | --- |
| Orbit around the body | Drag the model |
| Zoom | Mouse wheel or trackpad pinch |
| Select a structure | Click a mesh or pick a result in the index |
| Focus on a selection | Double-click a mesh or select **Focus** |
| Prefer a ghosted surface when picking | **Alt** + click |
| Peel away the selection | **H** or **Hide** |
| Restore the last hidden item | **Ctrl** + **Z**, **Cmd** + **Z**, or **Undo hide** |
| Change orientation | Anterior, Posterior, Left/Right lateral, Superior, or Inferior |
| Reframe the view | **Fit** |
| Reset the dissection | **Reset all** |

## Build from source

### Linux (GTK)

The Linux build uses a C compiler, `dpkg-deb`, and the GTK 3, WebKitGTK 4.1, and JavaScriptCore GTK 4.1 runtime libraries. The build is dependency-free on the JavaScript side; no npm install or bundler is required.

```sh
git clone https://github.com/tbwcheatwood-hue/Atlas-Human.git
cd Atlas-Human
./desktop/build-linux.sh
```

Look in `out/` for the Debian package and portable tarball. The native launcher loads the bundled viewer and model files through an internal resource scheme; external reference links open separately only when you click them.

### Windows and macOS (Tauri)

Install Node.js 22+, stable Rust, and the [Tauri desktop prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS. Build on the matching OS:

```sh
npm ci
npm test
```

- **Windows x64**: `npm run desktop:build -- --bundles nsis --target x86_64-pc-windows-msvc`.
- **macOS universal**: `rustup target add aarch64-apple-darwin x86_64-apple-darwin`, then `npm run desktop:build -- --bundles app,dmg --target universal-apple-darwin`.

The build embeds the same checked-in atlas assets used by Linux. Tauri uses WebView2 on Windows and WKWebView on macOS; the view opens inside a native window, not an external browser. The build step prepares browser-independent local module paths and excludes service workers from the desktop package. See `src-tauri/target/<target>/release/bundle/` for output.

| Path | Purpose |
| --- | --- |
| [`desktop/`](desktop/) | GTK launcher, Linux build script, and desktop shortcut installers |
| [`src-tauri/`](src-tauri/) | Desktop shell and packaging for Windows and macOS |
| [`dist/`](dist/) | Buildless viewer, camera, scene, dissection, search, and study UI |
| [`dist/details.js`](dist/details.js) | Anatomy descriptions, structured reference fields, and related IDs |
| [`dist/assets/anatomy/`](dist/assets/anatomy/) | Nine GLBs, structure manifest, and attribution |
| [`validate.mjs`](validate.mjs) | Verifies mesh names, layer assignments, descriptions, and related IDs |

Run the checks with Node 22 or newer:

```sh
node validate.mjs
node test-workbench.mjs
node test-offline.mjs
```

Run `npm test` to include the Windows/macOS asset-staging checks. The offline service-worker test applies to the optional browser-based development preview. The installed desktop app reads its included assets directly and does not use a service worker.

## Troubleshooting

- **The shortcut doesn't open:** Try launching **Atlas Human** from the app menu. If your file manager marks the desktop launcher as untrusted, right-click it and choose **Allow Launching** if offered. Some desktops do not display icons on the wallpaper by default.
- **The window opens but the model is missing:** Check that WebGL 2 is available to WebKitGTK and that your graphics drivers are installed. In the portable folder, run `./atlas-human --verify-assets` to confirm the bundle contains its local resources. The anatomy index remains available if WebGL is unavailable.
- **An organ looks cut off or missing:** Check whether a plane is enabled or the structure was hidden. Use **Reset all** if you want the original view.
- **A reference link doesn't open offline:** The model and annotated index are local. Linked reference pages still require an internet connection.

## Data, credits, and limitations

The atlas shows one adult reference model. It omits reproductive anatomy and some fine structures, groups certain meshes, and uses procedural approximations for the kidneys. Measurements in the inspector are model bounds, not clinical measurements. The app is intended for learning, not diagnosis or procedure planning.

- **Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0**
- **BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan**
- The GLBs and manifest are redistributed unmodified from the **Astronaut Health Intelligence Platform**. See the [asset credits and license](dist/assets/anatomy/LICENSE.md) and [model provenance](https://lucaspalharesbarbosa.github.io/astronaut-health-intelligence-platform/data/anatomy-assets).
- [Three.js MIT license](dist/assets/three/LICENSE) · [OpenStax Anatomy and Physiology 2e](https://openstax.org/books/anatomy-and-physiology-2e/pages/preface)

The screenshots in this README contain the credited anatomy models and are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
