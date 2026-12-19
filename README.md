# КВИЗЕР — Kazakh Language Learning

A Kazakh-first, Russian-supported learning app built around the supplied school materials.

## Run

```sh
npm test
python3 -m http.server 8080
```

Open `http://localhost:8080`. No application dependencies or build step are required.

## Features

- Six curriculum sections
- Searchable Kazakh–Russian dictionary
- `.pl` lesson import
- Vocabulary multiple-choice practice
- Three-tick word mastery and local progress
- Responsive interface and installable offline PWA shell

## Source corpus

The initial source collection was processed from 13 photographs: 6 thematic units, 201 vocabulary entries, 84 tasks (59 checkable and 25 requiring review), and 18 supplementary blocks. Original and reconstructed content must remain distinguishable.

The repository currently includes the six-unit manifest and one imported grammar/analysis `.pl` lesson. The complete prepared corpus files were not available to the repository-writing process, so missing unit texts and tasks have not been invented. See [content policy](docs/content-policy.md), [content model](docs/content-model.md), and [implementation notes](docs/implementation.md).

## Integrity rules

- Preserve Kazakh source wording and separate Russian translations.
- `→` indicates a source answer key; `?` means tentative and must not be auto-graded.
- Missing keys and open-ended tasks are not auto-graded.
- Never label reconstructed or generated content as original.
- Student handwriting is not an authoritative answer key.

## Hosting

Enable GitHub Pages in Settings → Pages and select **GitHub Actions** as the deployment source. The included workflow publishes the static app on pushes to `main`.
