# Atlas Human
A private-first interactive anatomy reference built with Three.js. Study 250 selectable structures across nine atlas layers. Search by name, isolate and focus anatomy, clip along anatomical planes, save favorites, or practice with randomized identification quizzes. No account or backend is required for the source build. Favorites are stored only in your browser.

## Run locally
Serve the static files with Python 3 or another local HTTP server:
```sh
python3 -m http.server 4173 --directory dist
```
Open http://localhost:4173 in a WebGL 2-capable browser. Models and dependencies are bundled. Educational use only; the adult reference does not represent anatomical variation, reproductive anatomy, or every fine structure.

## Credits
See [model credits](dist/assets/anatomy/LICENSE.md) for Z-Anatomy, BodyParts3D and AHI attribution and the CC BY-SA 4.0 license of the unmodified redistributed GLB and manifest. The upstream BodyParts3D attribution is retained. Three.js is included under its MIT license at [dist/assets/three/LICENSE](dist/assets/three/LICENSE). Anatomy summaries are original educational text based on [OpenStax Anatomy and Physiology 2e](https://openstax.org/books/anatomy-and-physiology-2e/pages/preface).
