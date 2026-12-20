# Football Knowledge Database (FKD)

FKD is a bilingual Spanish/English football encyclopedia for iPhone and Android tablets. It is designed for historical and structured football knowledge, not live scores or current league tables.

## Current application

The repository includes a GitHub Actions validation workflow (JavaScript syntax, manifest JSON and required files).

- Responsive, installable web app (PWA) with dark, light and green themes.
- Modules for players, clubs, competitions, coaches, national teams, federations, stadiums, referees, seasons, historic matches, awards, tactics and manual alerts.
- Create, edit, search across all record fields (including linked records), sort and delete records.
- Relational links between players, clubs, competitions, coaches and the other modules, including automatically derived club-to-competition relationships.
- Duplicate-name warning, relationship cleanup when deleting records, database integrity check and JSON backup reminder.
- Record shared metadata plus category-specific fields for every module.
- Local browser storage; JSON backup/import and CSV export.
- Print-friendly layout to save a PDF from the browser.
- Basic offline app-shell cache after the first successful load.
- Starter examples of historic matches and Ballon d'Or winners.

## Run locally

Serve this folder from a local static web server. Opening `index.html` directly works for basic browsing, but service-worker/offline and install features require HTTPS or localhost.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Open **Actions**, run the workflow **Deploy FKD to GitHub Pages**, and wait for it to finish.
4. Open the published URL. On iPhone use Safari → Share → Add to Home Screen. On Android use Chrome → Install app / Add to Home screen.

The validation workflow runs on pushes to `main`. The deployment workflow runs automatically on pushes to `main` after GitHub Pages is configured to use GitHub Actions.

## Data and privacy

The current version stores records in the browser's localStorage. The app does not send records to a server. Browser data can be lost when site data is cleared, so export JSON backups regularly. JSON import replaces the current database after confirmation; malformed records are rejected and references to missing records are removed.

## Not implemented yet

- User accounts, cloud sync and shared access.
- Automatic transfer/loan/coach-change monitoring and device push notifications.
- Verified live data feeds or automatic data population.
- Dedicated PDF document generation (current PDF option uses the browser print dialog).
- Fully normalized contract-by-season career timelines and advanced statistical profiles.

These features require additional services, data sources, security design and testing. They are not represented as active features in this release.

## Accuracy

The starter historical entries are examples, not an exhaustive or continuously updated database. Check facts before using them in formal research. FKD intentionally lets the user curate the encyclopedia.
