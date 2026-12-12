# Mind Atlas

An offline iPhone web app for learning cognitive science across six disciplines. Start with a prediction, investigate a result, and practice using the idea in a new situation.

The full atlas starts at `game/index.html`. The proposed first lesson lives in `experiments/first-lesson.html` and can be opened directly. It is a separate prototype for evaluating the opening experience. The Vercel production deployment is managed separately.

## Run and check

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/game/` or `http://localhost:8000/experiments/first-lesson.html`.

Run the following Node checks from the root. They have no external dependencies.

```sh
node game/data/build-rules.mjs --check
node game/learning/check.mjs
node agents/evaluate.mjs
```

For the first-lesson browser check install Playwright, install Chromium with its system dependencies, then run `node agents/first-lesson.mjs chrome`. For the full atlas browser and Game-Anything suites see [RUN.md](RUN.md).

## License and credits

Mind Atlas is copyright © 2026 William Menjivar and is available under the [MIT License](LICENSE). Keep the copyright and permission notices with copies or substantial portions of the software.

Mind Atlas uses the [Game-Anything](https://github.com/HKUDS/Game-Anything) kernel under its [MIT license](game/GAME-ANYTHING-LICENSE.txt). The bundled Instrument Serif font uses the [SIL Open Font License 1.1](game/INSTRUMENT-SERIF-OFL.txt).
