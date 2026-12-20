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


## Alcance masculino, opciones "Otro" y relaciones ampliadas (v0.5)

La base inicial se orienta al fútbol masculino: se retiraron los campos de categoría femenina/mixta y el tipo de club que duplicaban esa decisión. En competiciones se conserva el ámbito clubes/selecciones, que sí es una distinción funcional; el campo genérico de rol queda oculto en ese módulo. Cuando un selector ofrece "Otro/Otra", aparece un campo de especificación obligatorio y no se permite guardar sin completarlo.

Se ampliaron los vínculos entre fichas: jugadores con clubes anteriores, entrenadores, partidos y premios; clubes con jugadores, entrenadores, competiciones, temporadas, partidos, premios y táctica; competiciones con participantes, jugadores, entrenadores, árbitros, partidos, temporadas y premios; además de relaciones entre selecciones, federaciones, estadios, árbitros, temporadas, partidos y conceptos tácticos. Las relaciones siguen apuntando a fichas existentes y permiten múltiples selecciones donde corresponde.


## Clasificación de clubes y competiciones

En clubes, la condición competitiva es una clasificación múltiple: profesional, semiprofesional, amateur, formativo, filial y reserva. Se puede marcar más de una condición, ya que pueden coexistir dentro de la estructura de un club. El campo genérico «Rol» se oculta en clubes y competiciones; en competiciones se utilizan los campos específicos «Ámbito», «Nivel / división» y «Formato».


El campo genérico «Rol / categoría» fue retirado del formulario común para evitar que aparezca en módulos donde no tiene un significado claro. Los registros antiguos conservan sus datos históricos de rol, pero ya no se edita desde el formulario general. Cada módulo debe utilizar campos específicos cuando corresponda.


## Relaciones heredadas automáticamente (v0.6)

Las relaciones entre clubes, jugadores, entrenadores y competiciones también se muestran de forma derivada. Un jugador hereda las competiciones vinculadas a su club actual o a sus clubes anteriores; un entrenador hereda las competiciones de sus equipos vinculados. En la ficha de una competición se muestran los jugadores y entrenadores vinculados a los clubes participantes, tanto mediante relaciones registradas en el club como mediante sus vínculos individuales con ese club. Estas relaciones derivadas no duplican ni sobrescriben los vínculos manuales: se calculan al mostrar los registros y se actualizan al cambiar los vínculos de origen.


## Reliability and data integrity (v0.7)

The editor no longer references the removed generic role field. Deleting a record also removes references to it from other records, and the operation rolls back if local storage cannot be saved. Saving a name that already exists in the same module asks for confirmation rather than silently creating a duplicate.

The Settings screen includes a read-only integrity check for duplicate names, broken links and records without names. JSON imports now require all module arrays, reject malformed records and duplicate IDs, normalize missing metadata, and remove links that point to records absent from the imported backup. Exporting JSON records the local date of the last backup and displays a reminder when no backup exists or the last one is at least seven days old.

Global search also includes automatically derived relationships. These checks run locally and do not transmit user records.
