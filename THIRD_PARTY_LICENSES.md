# GTA VI Companion – Datenquellen und Lizenzen

Stand: 7. Dezember 2026. Inoffizielles Fanprojekt.

## Datenquellen
- **PS5-Spielstand-Inventar, Kleidung, Tattoos, Waffenmods, Sammelobjekte und Aufgaben:** [NotHGM/gta6-hash-database](https://github.com/NotHGM/gta6-hash-database), © 2026 NotHGM, **MIT**. Die Datei `save-catalog.json` ist ein bearbeiteter Auszug aus `data/save/items.tsv`, `missions_and_tasks.tsv` und `collectibles.tsv`.
- **Grunddaten (unter anderem Missionen, Trophäen, Tiere, Immobilien und Orte):** [GTA Atlas](https://atlasgta.com/data/), **CC BY-SA 4.0**. Die in der App übernommenen und veränderten Datenauszüge stehen unter derselben CC BY-SA 4.0.
- **Fahrzeuge, Waffen, Läden, Radio und Tiere:** [GTA6Gang](https://gta6gang.com/pages/gta6-open-data.html), **CC BY 4.0**. Ursprungsbelege pro Datensatz bleiben, soweit vorhanden, im clientseitigen Katalog.
- **GTA-Town-Fahrzeuge, Waffen, Missionen, Trophäen, Challenges:** [GTA Town](https://gtatown.com/creators/data), öffentliche Datensätze mit Quellenangabe. Der Browser fragt die öffentliche API direkt ab; die App stellt die Daten **nicht als kopierbare API oder Datei** erneut bereit. Siehe [Lizenz](https://gtatown.com/licence/data).
- **Offline-Basiskatalog:** [outlawdb/datasets](https://github.com/outlawdb/datasets), **CC BY-SA 3.0**, ergänzt um die vom Nutzer übermittelten Ingame-Funde.
- **Weiterführende externe Referenz (kein automatischer Import):** [VCML Fits](https://vicecitymedialab.com/en/database/fits), Kleidung, Frisuren und Tattoos. Kein bestätigter wiederverwendbarer API-Datensatz.
- **Weiterführende API mit Schlüssel (nicht verbunden):** [vice-city.app Developers](https://vice-city.app/developers). Ohne vom Nutzer eingerichteten Schlüssel erfolgt kein Abruf.

Alle Einträge enthalten den Kenntnisstand und sind **keine Garantie**, dass ein Objekt im aktuellen Spielstand verfügbar, kaufbar oder erneut erhältlich ist.

- **Open GTA 6 Map:** [fbritoferreira/gta6](https://github.com/fbritoferreira/gta6), Original-Daten und Karteneinträge unter **CC BY 4.0**. Der bearbeitete Auszug `open-map-catalog.json` enthält Namen, Community-Fundorte, Kategorisierungen und Positionskoordinaten, aber **keine Original-Spielbilder**. Attribution: „Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0“. Lizenz: https://creativecommons.org/licenses/by/4.0/ . Änderungen: Filterung auf Sammelobjekte, Aktivitäten und Standout-Markierungen; Umwandlung der Felder in GTA-Companion-Katalogschema, Weglassen der Screenshot-Pfade. Die Lizenz des Originalprojekts schließt Rockstar-/Take-Two-Bildmaterial ausdrücklich aus.
- **Vice-City.app:** [API-Dokumentation](https://vice-city.app/developers), noch nicht automatisch ausgenutzt. `netlify/functions/vice.js` stellt nur mit eigenem serverseitigem `VICE_CITY_API_KEY` die freigegebenen Metadaten über einen begrenzten API-Proxy bereit. Bilder sind laut Entwicklerdokumentation mit `include=images` prinzipiell verlinkt; ihre **eigenen Nutzungsrechte sind nicht automatisch geklärt**. Deshalb kein automatischer Foto-Import, keine Schlüssel im Git und kein Demo-Katalog als vollständig.

## MIT-Lizenzhinweis (NotHGM)

Copyright (c) 2026 NotHGM

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
