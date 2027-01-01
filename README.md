# Grade 4 Science — Chapters 6, 7 and 8

Interactive classroom app for Grade 4 Science. Students explore force, wind, rubber-band power, soil, water, and how ancient Egyptians moved giant statues.

The app is a static site: HTML, CSS, JavaScript, WebP images, and one JSON config file. No build step is required.

## Run locally

Open the folder with a local web server. Opening `index.html` directly from disk will fail because the app loads `config.json`.

```bash
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

Use landscape orientation. On a phone or tablet, turn the device sideways.

## Teacher controls

- **Hold a locked stage or chapter for 3 seconds** to unlock it for the class.
- Set `progress.openAllStages` to `true` in `config.json` to open every lesson stage. Set it to `false` to keep stages locked until the previous stage is finished.
- **New class** resets progress for that chapter.
- Sound and fullscreen buttons sit in the top-right corner.

Progress is saved in the browser under the storage key in `config.json`.

## Project layout

```
index.html          App shell and loader
config.json         All app settings
sw.js               Offline cache
css/style.css       Layout and UI styles
js/                 Game logic, questions, and Science Keys
assets/             Images
```

### JavaScript files

| File                              | Role                                                    |
| --------------------------------- | ------------------------------------------------------- |
| `js/boot.js`                      | Loads `config.json`, scripts, and the first images      |
| `js/runtime.js`                   | Config helpers (`asset()`, sound helpers, stage unlock) |
| `js/assets.js`                    | Preload lists built from `config.json`                  |
| `js/core.js`                      | Stage, sound, navigation, chapter menu                  |
| `js/stages1.js` / `js/stages2.js` | Chapter 6, Lesson 1                                     |
| `js/lesson2.js`                   | Chapter 6, Lesson 2 and shared quiz screen              |
| `js/ch7.js` / `js/ch8.js`         | Chapters 7 and 8                                        |
| `js/questions*.js`                | Quiz banks                                              |
| `js/keys*.js`                     | Science Keys revision cards                             |

## Config file

Edit `config.json` to change app behaviour without touching scene code.

| Section    | What it controls                                                                             |
| ---------- | -------------------------------------------------------------------------------------------- |
| `app`      | Title, storage key, cache name, stage size, default progress, car colours, script load order |
| `loader`   | Loading timeout, background preload concurrency, loading label                               |
| `progress` | `openAllStages`: `true` opens every lesson stage, `false` keeps sequential lock              |
| `ui`       | Unlock hold time, toast/tip duration, confetti                                               |
| `sound`    | Click, success, error, win, hit, and wind tones                                              |
| `chapters` | Chapter list, titles, lesson names, and which chapters are playable (`go`)                   |
| `chapter6` | Lesson 1 and 2 stage lists, collected car parts, maze timer, book results                    |
| `chapter7` | Lesson stage lists and rubber-band experiment results                                        |
| `chapter8` | Lesson stage lists, water-race times, statue worker counts, menu hotspots, background music  |
| `assets`   | Images to preload first, images to preload later, unused leftover artwork                    |

After changing `config.json`, bump `app.cacheName` if the app is installed or cached offline.

## Editing questions and keys

- Chapter 6 quizzes: `js/questions.js`
- Chapter 7 quizzes: `js/questions7.js`
- Chapter 8 quizzes: `js/questions8.js`
- Science Keys cards: `js/keys.js`, `js/keys7.js`, `js/keys8.js`

Question types:

- `complete` — fill in the missing word
- `choice` — multiple choice or True/False
- `multi` — choose every correct option
- `open` — write an answer, then show the model answer

## Chapters

1. Chapters 1–5 appear on the home screen and stay locked until a teacher unlocks them. They are marked coming soon.
2. **Chapter 6 — The Force of Wind:** wind-powered cars and sail size.
3. **Chapter 7 — The Force of Rubber:** stretch distance and number of rubber bands.
4. **Chapter 8 — Soil, Water, and Life in Egypt:** soil and water, then moving giant statues.

## Offline use

When the app is served over HTTP, it registers `sw.js`. Code files are fetched from the network first; images are served from cache when available.
