# FKD feature and data notes

## Record model

Each record currently contains:
- `id`: local identifier
- `name`: required display name
- `country`, `role`: optional descriptive fields
- `startYear`, `endYear`: optional year range
- `description`, `notes`: optional text
- `createdAt`, `updatedAt`: timestamps

Records are grouped by module. This simple model is intentionally editable and portable; it is not yet a relational football database. For example, a player's club history is currently recorded in the description/notes rather than through linked season contracts.

## Modules

Players, clubs, competitions, coaches, national teams, federations, stadiums, referees, seasons, historic matches, awards, tactics and manual alerts.

## Backup behavior

JSON export includes app name, version, export timestamp and all module arrays. JSON import validates module arrays and asks before replacing local data. CSV export is a flat one-record-per-row export. PDF output uses the browser's print function.

## Offline behavior

The service worker caches the static application shell. It does not provide server sync, background data feeds or guaranteed offline access before the first successful online load.
