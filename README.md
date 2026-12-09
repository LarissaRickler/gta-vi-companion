# GTA VI Companion

> **Verbindliche Produkt- und Designentscheidungen:** [docs/DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md). **Vollständige chat-übergreifende Projektübergabe:** [docs/GTA_PROJECT_HANDOFF.md](docs/GTA_PROJECT_HANDOFF.md). Vor UX-, Datenmodell- oder Fortschrittsänderungen lesen. Ältere Beschreibungen weiter unten dokumentieren teilweise nur den historischen Implementierungsstand.

> **Entwicklungsstand 09.12.2026:** [Umsetzungsbericht, Tests und offene Punkte](docs/IMPLEMENTATION_2026-12-09.md). Änderungen an Katalog, Spielständen, Untergruppen und Quellen sind zunächst im Branch `develop/collection-and-camera`, **noch nicht automatisch in Produktion**. Keine API-Schlüssel im Repo hinterlegen.

Spoilerarmer, mobil nutzbarer Fortschrittstracker für GTA VI.

## Hosting
Netlify: Publish directory `.` (Root), kein Build-Befehl. HTTPS ermöglicht PWA-Offline-Cache.

## Nutzung
Eigene Fahrzeuge, Waffen, Tattoos, Masken, Brillen, Kleidung und Missionen erfassen; Risikomarkierung, Story-Check, Fotos, mehrere Spielstände, Export/Import.

## Sicherheit
Keine Supabase-Schlüssel hinterlegt; Daten bleiben zunächst lokal im Browser. Vor einem Gerätewechsel JSON-Backup exportieren. Spielkatalog ist unvollständig und keine Garantie für sichere Verkäufe.

## Externe Katalogdaten (Dezember 2026)

- **GTA Atlas:** `https://atlasgta.com/data/` – Missions-, Sammlungs-, Waffen-, Fahrzeug-, Immobilien-, Trophäen- und Tierdaten; **CC BY-SA 4.0**, siehe [Nutzungsbedingungen](https://atlasgta.com/terms/). Die App ruft diese Datensätze über eine serverlose Netlify-Funktion ab und zeigt die Quellenkennung an. Die von GTA Atlas übernommenen und angepassten Daten stehen ebenfalls unter CC BY-SA 4.0.
- **outlawdb:** `https://github.com/outlawdb/datasets` – ursprünglicher lokaler GTA-VI-Fahrzeug- und Waffenkatalog; **CC BY-SA 3.0**, mit unveränderten Quellenangaben in `catalog.json`.
- **GTA Town:** `https://gtatown.com/creators/data` – optionaler experimenteller Browser-Direktabruf. **Keine Weiterveröffentlichung als API/Datensatz**; die Funktion `netlify/functions/catalog.js` ruft ausdrücklich ausschließlich GTA Atlas ab.
- **Nutzerbelege:** Manuell aus Screenshots abgelesene 28 Standout-Fahrzeug- und Waffenvarianten, in der Sammlung als entdeckt vorregistriert. Wiederbeschaffbarkeit und Erwerbsstatus sind keine automatisch überprüften Spieldaten.

Daten-Abdeckungsgrad und Fortschrittsanzeige sind getrennt: Bei einer Kategorie ohne importierte Einträge steht *Noch keine Katalogdaten*, nicht `0/0`. Quelle und Lizenz sollten bei jeder Wiederverwendung dieser Daten kenntlich gemacht werden. Die App ist ein inoffizieller GTA-VI-Tracker, keine offizielle Rockstar-Datenbank. 

## Multi-Source Completionist-Katalog v1.16 (07.12.2026)

- **Offline:** `catalog.json` (332 Fahrzeuge/Waffen) und `save-catalog.json` (5.951 aus echten PS5-Spielstandtabellen abgeleitete Gegenstände, Schmuck, Kleidung, Tattoos, Waffenmods, optionale Aufgaben und Sammelobjekte). Erster Spielstart kann beide statischen Dateien im Service Worker cachen; Spielstände bleiben lokal unter unverändertem Schlüssel.
- **Online automatisch:** GTA Atlas (12 Datensätze, CC BY-SA 4.0), GTA6Gang (5 Datensätze, CC BY 4.0) über `netlify/functions/catalog.js` sowie GTA Town (Fahrzeuge, Waffen, Missionen, Trophäen, Herausforderungen) direkt vom Browser. Daten mehrerer Anbieter werden zusammengeführt; vorhandener Spielstandsfortschritt wird nicht überschrieben.
- **Externe Referenzen:** VCML Fits (kein verifizierter offen lizenzierter API-Export), vice-city.app (API-Schlüssel für JSON erforderlich). Nicht ohne Einwilligung oder Nachnutzungsrecht importiert.
- **Status:** Unter Einstellungen erscheinen Ladefehler, Datenmengen und ein gemeinsamer Aktualisieren-Knopf. Es gibt keinen Anspruch auf vollständige Quest- oder Kosmetikerfassung; Hinweise zur Wiederbeschaffbarkeit sind lediglich dort individuell verifiziert, wo die Quelldaten dies tragen.
- **Lizenzen:** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md). Externe Datensätze bleiben dem jeweils genannten Lizenzmodell unterstellt.

## Sammlungs-Galerie v1.18 (08.12.2026)

- Hauptnavigation zeigt die Gesamtsammlung wie einen Completionist-Guide: Abschnitte mit 3-spaltigen Kategorie-Kacheln, Piktogrammen, Zählern und Fortschrittsbalken.
- Fahrzeugdetails und andere Objekte nutzen zweispaltige Galeriekarten mit Statusindikator und direkten **Entdeckt**-/ **Besessen**-Schaltflächen. Detailseite weiterhin für Fundort, Werte, Wiederbeschaffbarkeit und Quellen.
- Datenbankdaten bleiben zentral im Katalog; im bestehenden lokalen Spielstand werden beim Abhaken nur die Identifikation und der persönliche Status ergänzt. Alte Einträge bleiben rückwärtskompatibel und können weiterhin über Namen/Quelle zugeordnet werden.
- Die Kleiderkategorie besitzt Untergruppen für Oberteile, Unterteile, Schuhe, Kopfbedeckungen, Jacken & Mäntel, Kleider & Anzüge, Unterwäsche & Bademode sowie Rest.
- Bilder werden ausschließlich aus expliziten Datenquellen-Feldern übernommen; zwei kleine Ingame-Bilder von **Purple Drank Emerus** und **DIY Chavos** stammen aus vom Nutzer eingesandten Fotos. Bei fehlenden Bilddaten erscheinen neutrale Kategorie-Icons statt falscher Fahrzeugfotos.
