# Atlas Human

An interactive 3D anatomy workbench with 250 selectable structures in nine independently loaded layers. It runs without a bundler, package installation, backend, or runtime CDN.

## Linux desktop edition

Atlas Human opens in a standalone GTK window, not a browser tab. The native launcher embeds the system WebKitGTK renderer and loads all nine models and all JavaScript from the installed bundle. No local server, cloud login or network is needed to use the workbench. External reference links open in your regular browser only when clicked.

### Install and create a shortcut

For Debian or Ubuntu on x86-64, from the folder containing the built package:

```sh
sudo apt install ./atlas-human_0.2.0_amd64.deb
atlas-human-create-shortcut
```

The package also adds Atlas Human to the application menu. Running the shortcut command as your normal user creates the launcher in your configured desktop folder. If your file manager requires it, right-click the icon and choose **Allow Launching**. The portable archive includes `./install-for-me.sh` to install for one user without sudo, provided GTK 3 and WebKitGTK 4.1 are already installed.

### Build from source

Use a Linux system with a C compiler, `dpkg-deb`, GTK 3 and WebKitGTK 4.1 runtime libraries. Run `desktop/build-linux.sh` to generate a Debian package and portable archive under `out/`. The browser version can still be used as a development preview via `python3 -m http.server 4173 --directory dist`; it is not required for the desktop edition.

- **Explore:** Search names, Latin aliases and systems; pick a result to fly to it. Use the six anatomical views or orientation controls. Double-click a structure to focus orbit on it and dim the context.
- **Dissect:** Press **H** to hide the selection and **Ctrl+Z** (or **Cmd+Z**) to undo. Reset all restores the initial composition but preserves bookmarks. Per-layer Ghost toggles, independent sagittal/axial/coronal cuts with flip, and system- or structure-level explosion let you inspect deeper structures. Cuts expose mesh surfaces, not simulated histology; material texture is illustrative.
- **Study:** Pin & Identify quizzes you on structures in the visible layers. Save structures with the star button; favorites stay in this browser.
- **Offline:** The desktop edition ships with the models. The optional browser development preview also supports explicit offline caching.

## Checks

Run with Node 22 or later:

```sh
node validate.mjs
node test-workbench.mjs
node test-offline.mjs
```

The validator checks exact one-to-one mesh IDs, layer membership, reference note coverage, and related IDs. The two smoke tests cover dissection state, search and the offline worker.

## Credits and limitations

See [model credits](dist/assets/anatomy/LICENSE.md) for Z-Anatomy, BodyParts3D and AHI attribution and the CC BY-SA 4.0 license of the unmodified redistributed GLB and manifest. The upstream BodyParts3D attribution is retained. Three.js is included under its [MIT license](dist/assets/three/LICENSE). Anatomy summaries are original educational text with references to [OpenStax Anatomy and Physiology 2e](https://openstax.org/books/anatomy-and-physiology-2e/pages/preface).

Educational use only. This adult reference does not represent anatomical variation, reproductive anatomy or every fine structure. Some items are grouped, and the kidneys are procedural approximations.
