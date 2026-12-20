# FKD feature and data notes

## Record model

Each record currently contains:
- `id`: local identifier
- `name`: required display name
- `country`, `role`: optional descriptive fields
- `extra`: module-specific values (dates, statistics, honours, formats and other attributes)
- `description`, `notes`: optional text
- `createdAt`, `updatedAt`: timestamps

Records are grouped by module. This simple model is intentionally editable and portable; it is not yet a relational football database. For example, a player's club history is currently recorded in the description/notes rather than through linked season contracts.

## Modules

Players, clubs, competitions, coaches, national teams, federations, stadiums, referees, seasons, historic matches, awards, tactics and manual alerts.

## Backup behavior

JSON export includes app name, version, export timestamp and all module arrays. JSON import validates module arrays and asks before replacing local data. CSV export is a flat one-record-per-row export. PDF output uses the browser's print function.

## Offline behavior

The service worker caches the static application shell. It does not provide server sync, background data feeds or guaranteed offline access before the first successful online load.

## Module-specific structured fields (v0.3)

The record editor now adds a dedicated field set for each of the 13 modules. The common name, country, category, description and notes remain available, while module-specific values are stored in an `extra` object on each record. The generic start/end year fields have been removed from the form and exports. Existing v2 records remain readable; records created before these fields existed simply show blank module-specific inputs when edited.

The dedicated field sets cover player identity and career, club identity and history, competition format and editions, coach career and style, national-team honours, federation governance, stadium characteristics, referee career, season outcomes, match details, award editions, tactical concepts, and manually tracked changes. Some multi-entry history fields are textareas in this iteration; normalized linked entities and per-season stat tables remain future work.


## Relational records (v0.4)

Records now support stable links to other records through a `links` object. Single links store a `{category,id}` reference; multi-links store an array of references. Searchable suggestions are populated from records already created, and the editor validates selections before saving. Country fields provide a localized searchable list. Clubs can link several competitions and seasons; players can link clubs, national teams, competitions and seasons; seasons can link competitions, champions and top players; matches can link competitions, teams, venues, referees and players. Links appear on record cards and are included in JSON and CSV backups. Older records without links remain valid.
