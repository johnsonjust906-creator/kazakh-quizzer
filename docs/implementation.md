# Implementation

## Runtime

КВИЗЕР is a static, dependency-free web application. It can be hosted on GitHub Pages or any static web server. The initial version uses browser-native JavaScript, CSS, HTML, localStorage, and a service worker.

## Implemented

- Kazakh-first interface with a Russian UI toggle.
- Six curriculum unit cards from the corpus manifest.
- Searchable Kazakh–Russian dictionary.
- `.pl` lesson importer for the established lesson tags.
- Vocabulary multiple-choice practice.
- Three-stage word mastery: each correct answer adds one tick, up to three.
- Local progress storage.
- Installable PWA shell and offline caching.
- Basic corpus validation and GitHub Actions workflow.

## Run locally

Requires Node.js 18+ for validation. The app itself has no runtime dependencies.

```sh
npm test
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## GitHub Pages

In repository Settings → Pages, enable GitHub Pages and select **GitHub Actions** as the build and deployment source. The deployment workflow then publishes the site on pushes to `main`. The application has no build step.

## Data boundaries

The manifest records all six source units. One complete imported `.pl` vocabulary lesson is currently included. The previously prepared corpus files `KVIZER_Kazakh_content_2026-12-19.md` and `.json` were not available to the repository-writing process. Therefore, the remaining six-unit reading texts, vocabulary and exercise records have not been fabricated. Add the original structured corpus under `data/content/` when it is available, then connect confirmed answer keys to the grading engine.

## Limitations

- No account system or cloud sync; progress is browser-local.
- The active drill is vocabulary multiple-choice. Original reading, listening, matching and open-response tasks require their source records.
- Imported `.pl` lessons are stored in browser localStorage and are not uploaded to GitHub.
- The service-worker cache version must be bumped when deployed assets change.
