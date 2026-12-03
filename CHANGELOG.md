# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-03

### Changed

-   `theme/views/layouts/layout.pug` and `theme/views/pages/default.pug` are indented by 4 spaces and quote attribute values in single quotes, the style every Nera template follows. A new site renders the same HTML as before.
-   Development: `npm run lint` runs `@nera-static/stan` (`nera-stan`) instead of ESLint, and the tests use `@nera-static/test-utils` (`scaffoldStarter`, `expectCleanBuild`, `STRICT_VALIDATE`); a new test keeps a fresh site clean with every output rule at `error`. The README has a "Development" section with both commands.

## [1.1.0] - 2026-10-16

### Changed

-   `engines.node` is `>=22.12.0`, documenting the real floor: on Node 20 the bundled npm 10.8 crashes while installing a fresh Nera site (`vite` 8's optional peers), and npm 10.9 ships with Node 22.12.
-   README: "Next steps" is renamed "First steps", the one section `nera new --starter blank` prints. Its plugin catalog link is a plain URL to https://nera.js.org/plugins/, readable in a terminal.

## [1.0.1] - 2026-10-14

### Changed

-   README: "Next steps" is the last section, so after `nera new`, which prints the README, it stands directly above the CLI's own next steps. It no longer repeats `npm run dev`, which the CLI already prints.

## [1.0.0] - 2026-10-14

### Added

-   First release: the `blank` starter for `nera new --starter blank`. Requires `@nera-static/nera` 1.11.0 or later. No theme, no plugins, no JavaScript, no third-party requests; a scaffolded site passes `nera build --check` and `nera validate` with no findings.
-   `pages/index.md`: a home page naming what to edit (`pages/`, `config/app.yaml`, `theme/views/`), how to add a plugin or a theme, and the `nera dev`, `nera build` and `nera check` commands.
-   `pages/imprint.md` and `pages/privacy.md`: clearly marked placeholders with a list of what an imprint and a privacy policy typically contain, to be replaced by the site owner's own legal texts.
-   `theme/views/layouts/layout.pug` and `theme/views/pages/default.pug`, overriding the scaffold's: a skip link as the first focusable element (visually hidden until focused), `<main id="main">` and a footer linking `/imprint.html` and `/privacy.html`. Both keep the `nera:scaffold-default` marker, so adding a theme later warns about the files they hide, as on a plain scaffold.
-   `config/app.yaml`: `lang`, `name`, `robots` and `translations.en` with `app_description`, `app_keywords` and the layout's labels `skip_to_content`, `imprint` and `privacy`, so `--lang` copies them into a new entry to translate.
