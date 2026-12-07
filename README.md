# GTA VI Companion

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
