# Umsetzungsbericht – GTA VI Companion (09.12.2026)

**Branch:** `develop/collection-and-camera`. Diese Änderungen wurden bewusst **nicht** nach `main` gemergt und **nicht** manuell auf Netlify veröffentlicht.

## Umsetzung nach Nutzerauftrag

### 1. Bilder
- Foto-Rollen sind getrennt: Nur bestehende, eintragsspezifische Katalogbilder werden als Referenzbild angezeigt; persönliche Fotos liegen im Spielstand-Fortschritt.
- Keine automatisch übernommenen Spielscreenshots aus Open GTA 6 Map: Die CC-BY-4.0-Lizenz dieses Repos deckt Rockstar-/Take-Two-Spielgrafik ausdrücklich nicht ab.
- Die Entwickler-API von vice-city.app bietet inzwischen `include=images` für Detailabfragen (teilweise Bilder mit Anbieter-Credit), **jedoch kein pauschales Recht zur Weiterveröffentlichung**. Vollständige legale Bildversorgung bleibt offen. Der Offline-Katalog hat weiterhin nur zwei eingebettete individuelle Bilder.
- Solange kein freigegebenes Bild vorhanden ist: neutrales passendes Icon; keine fremden oder geratenen Fahrzeugbilder.

### 2. Katalog ↔ Spielstand
- Neuer **pro Spielstand** geführter `progress`-Layer: `slot.progress[<catalog_id>]`; stabile Referenz `item_id`, unabhängig markierte Flags, eigene Notiz, eigenes Foto und persönliche Angaben.
- Alten Browser-Speicher `gta-vi-companion-v06` weiterverwenden; **nicht** stillschweigend löschen.
- Vor der ersten tatsächlichen Fortschrittsmigration Kopie im LocalStorage-Schlüssel `gta-vi-companion-v06-before-progress-v2` erstellen. `slot.items` bleibt für Rückwärtskompatibilität unangetastet.
- Automatische Zuordnung ausschließlich anhand vorhandener Quell-ID oder exaktem normalisiertem Name+Kategorie-Treffer (inklusive bekannter Fahrzeughersteller-Präfixe). Unverknüpfte eigene Einträge bleiben unverändert und erhalten in Einstellungen eine bestätigungspflichtige Zuordnungsfunktion.
- Kamera schreibt bestätigte Katalogtreffer in den Fortschrittslayer, nicht als Parallelkatalog; ohne eindeutigen Treffer wird kein neuer losgelöster Kataloggegenstand erstellt.
- JSON-Backups erlauben weiterhin früher vorhandene, inzwischen ausgeblendete Kategorien, statt sie bei Import ohne Grund zurückzuweisen.

### 3. Fahrzeug- und Gegenstandsgruppen
- Verifizierte Standout-Untergruppen werden nur aus vorhandenen belegten Feldern übernommen; unbekannte Gruppenzuordnungen bleiben **Nicht zugeordnet**.
- Die zwei früheren Hauptgruppen Standouts und Standardfahrzeuge bleiben erhalten; Standardfahrzeugklassen normalisieren sinngleiche Quelllabels (z. B. SUV/SUVs/4-door SUV).
- Zusätzlich erhalten Sammelobjekte, Aktivitäten und weitere Klassen Untergruppen nach den tatsächlich gelieferten `cls`-/Unterkategorie-Feldern.
- **DIY Chavos** ist jetzt, belegt durch GTABase und GTA6 House, der Standout-Gruppe **Leonida Man** zugeordnet; **Purple Drank Emerus** bleibt in **Ultra-Luxe**.
- Herstellerpräfixe können einen identischen Gegenstand nicht mehr doppelt erscheinen lassen (`Dinka DIY Chavos` vs. `DIY Chavos`).

### 4. Quellen
- **Open GTA 6 Map**: 2.983 neue Community-Fundortdatensätze in `open-map-catalog.json`, davon 719 Standout-Fahrzeugmarkierungen, 1.910 Sammelobjekte und 354 Aktivitäten. Gefilterter und transformierter statischer Snapshot aus `fbritoferreira/gta6/public/data/locations.json`, attribution **CC BY 4.0**, Bildpfade bewusst entfernt.
- **Manuelle Online-Aktualisierung:** Zusätzlich zum statischen Offline-Snapshot kann in Einstellungen über die Netlify-Function `netlify/functions/open-map.js` der aktuelle Open-Map-Datensatz erneut eingelesen werden. Die Function whitelisted ausschließlich die Open-Map-Quelle, limitiert die Größe, transformiert nur erlaubte Feldtypen und entfernt Screenshots. Scheitert die Online-Aktualisierung, bleibt der letzte lokale Datenbestand erhalten.
- **Vice-City.app**: neuer `netlify/functions/vice.js` als allowlist-beschränkter Serverproxy. Der echte API-Key wird **ausschließlich** über die Netlify-Umgebungsvariable `VICE_CITY_API_KEY` bereitgestellt, nicht durch das GitHub-Repository oder Browser-Code. Die App hat einen ausdrücklich ausgelösten Abruf in Einstellungen (kein ungewollter API-Verbrauch beim Öffnen).
- **Wichtig:** Ohne eingerichteten Schlüssel liefert die Vice-City.app-Verbindung noch keinen vollständigen Import. Der kostenlose API-Plan lässt laut Dokumentation nur 5 Anfragen/Tag und bis zu 25 Datensätze/Seite zu; die Oberfläche kennzeichnet einen bloßen Teilbestand. Der Import ist vorbereitet, kein bereits laufender Vollabgleich.
- Bekannte vorhandene Quellen (GTA Atlas, GTA6Gang, GTA Town, Spielstandtabellen) werden weiterhin genutzt.

### 5. Verlust- und Kosmetik-Risiko
- Einträge sind **nicht automatisch missable**, nur weil sie bei Community-Quellen auftauchen oder eine allgemeine Vermutung existiert.
- Gesichert als **Missable** wird nur bei ausdrücklichem `missable: true`, separat dokumentiertem `missable_verified: true` und einer Quellenangabe. Ein bloßes `verified_in_game` bestätigt lediglich das Item, *nicht* die Verpassbarkeit.
- Eintragsspezifische Wiederbeschaffbarkeit wird erst bei expliziten Prüffeldern als belegt angezeigt; sonst **Unbekannt**.
- Für Standouts erscheint separat ein allgemeiner Quellenhinweis zum möglichen Verlust exklusiver Lackierungen/Teile. WAiNK-Scan und Originaloptik werden als persönliche Angaben geführt, ohne Wiederbeschaffbarkeit zu behaupten.
- Persönlich markierte Risiken bleiben unabhängig von externen Fakten filterbar.
- **Weiter offen:** ausführliche Einzelrecherche für tausende Items und belastbare Wiederbeschaffbarkeits-Beweise.

### 6. Migration und Tests
- Migration erhält frühere Markierungen, Fotos und Notizen; mehrere Spielstände behalten unabhängige Layer.
- Geprüft per JavaScript-Syntaxkompilierung und isolierten Regressionstests: Herstellerpräfix-Deduplizierung, Altbestand bleibt erhalten, Layer erstellt, Original-Backup vor der Migration, altes Beweisfoto getrennt, entdeckter Status bei verkauftem Auto, eine gefundene Waffe, unbekannter Altbestand bleibt erhalten.
- **Noch offen:** kompletter E2E-Test im echten mobilen Browser, gespeicherte Fotos nach Refresh/Spielstandwechsel, Import auf realem Gerät und echte API-Aufrufe mit konfiguriertem Schlüssel. Kein fertiger oder überprüfter Live-Deploy.

## Bereitstellung nach Abschluss
1. Auf dem Entwicklungsbranch alle offenen Browser- und Quelltests durchführen und gegebenenfalls API-Key separat in Netlify einrichten. Nicht im Repo hinterlegen.
2. Bestehende mobile Spielstände als JSON exportieren.
3. Erst nach Freigabe Entwicklungsbranch nach `main` mergen und Netlify-Produktion kontrollieren, inklusive PWA-Cache-Wechsel.
4. Bei sichtbaren alten Tabs Service-Worker-Cache prüfen, bevor Codeänderungen wiederholt werden.

## Quellen
- Open GTA 6 Map: https://github.com/fbritoferreira/gta6 (CC BY 4.0 nur für eigenes Material)
- Vice-City.app: https://vice-city.app/developers (API-Zugang, Limit, Bild- und Nutzungshinweise)
- GTABase Standout DIY Chavos: https://www.gtabase.com/gta-6/vehicles/diy-chavos
- GTA6 House DIY Chavos: https://gta6.house/library/vehicles/diy-chavos
- GTABase allgemeine Standouts: https://www.gtabase.com/gta-6/map/?feature=standout-vehicle

## Zusatzprüfung – eindeutige Fundorte und Datenqualität (09.12.2026)

- Open-GTA-Map-Snapshot nach Nachprüfung korrigiert: **2.580** katalogisierte Objekte (1.910 Sammelobjekte, 354 Aktivitäten, 316 ausdrücklich als `standout-vehicle-*` markierte Fahrzeugfundorte). **403 generische `vehicle-spawn-*`-Markierungen entfernt**: Eine normale Fahrzeug-Spawnposition ist nicht automatisch ein einzigartiges Standout-Fahrzeug. Die manuelle Open-Map-Aktualisierung nutzt jetzt dieselbe Regel.
- Doppelte **Anzeigenamen** sind bei physischen Sammelobjekten normal: beispielsweise mehrere „Cocaine Flamingo“-Positionen. Für Aktivitäten und Sammelobjekte aus Open GTA 6 Map ist die ID pro Fundort maßgeblich; die Karten und Detailansichten wählen nach ID statt nach Namen. Erledigung eines Fundorts darf keinen anderen Fundort mit gleichem Namen abhaken.
- Migration: Ein alter Eintrag ohne bekannte Quell-ID darf bei mehrdeutigen Map-Namen nicht stillschweigend einem der Fundorte zugewiesen werden. Das alte Häkchen/Foto bleibt in einem **nicht zugeordneten Alt-Eintrag** erhalten; die Originaldaten bleiben unangetastet.
- Jeder Open-Map-Eintrag verlinkt auf seine individuelle Fundort-Seite unter `fbritoferreira.github.io/gta6/l/<id>/`. Die Quellenangabe bleibt ausdrücklich CC BY 4.0 **nur für originäre Metadaten**; Rockstar-Screenshots werden weiterhin nicht importiert.
- Verpassbarkeit oder Wiederbeschaffbarkeit wird erst dann als „belegt“ markiert, wenn explizite Verifizierungsflags **und** individuelle Quellenlinks vorhanden sind. Ein generischer API-/Repository-Link ist kein Beleg.
- Kamerasuche bei gleichnamigen Katalogobjekten: Treffer mit Fundort unterscheiden; keine unbestätigte automatische Auswahl eines beliebigen gleichnamigen Eintrags.
- Regression: JavaScript-Syntaxkompilierung erfolgreich; isolierte Testfälle mit **zwei gleichnamigen Cocaine Flamingos** und einem alten unzugeordneten Fund bestätigen, dass beide Katalogpositionen getrennt bleiben, der Altbestand erhalten bleibt und keine falsche Migration erfolgt. Zusätzliche `tests/catalog-layer.test.cjs`-Prüffälle committed; **vollständiger Node-/Browser-Test bleibt ausstehend**.
- Die gesondert probeweise erzeugte Datei `map-catalog.json` wurde wieder entfernt; `open-map-catalog.json` bleibt die alleinige eingebundene Offline-Quelle. **Keine Änderung an `main`, kein Deployment**.

## Abschlussprüfung der neuen Standout-Untergruppen und Variantenidentitäten

- Nach Sichtung der Original-Metadaten `fbritoferreira/gta6/public/data/locations.json` enthalten **151 der 316 expliziten Standout-Fundorte** ein Feld im Beschreibungstext der Form `Set: Gruppenname;`. Daraus wurden **25 tatsächlich bezeichnete Gruppen** übernommen (u. a. Ultra-Luxe, Girlypop, Leonida Man, Mudder und Ripped & Shredded). Diese Zuweisungen haben **Community-Quellenstatus**, nicht den Status einer offiziellen Rockstar-Bestätigung. **165 weitere Fundorte bleiben „Nicht zugeordnet“.** Der Live-Abruf übernimmt das explizite `Set:`-Muster ebenso.
- Verschiedene Fahrzeuge können denselben Modellnamen haben: `Bravado Banshee` als normales Basisfahrzeug ist **nicht automatisch** die gleichnamige Standout-Variante. Für Fahrzeuge mit ausgewiesener `vehicle_collection` trennt der Katalogschlüssel daher `::base` und `::standout`. Alte Spielstände ohne Variantenbezug werden nur bei eindeutiger Zuordnung migriert.
- Isolierter Funktionstest mit dem tatsächlich auf dem Branch vorhandenen JavaScript: ursprüngliche verkaufte `Dinka DIY Chavos`-Markierung samt persönlichem Foto wurde zum Standout-Katalogeintrag migriert, bleibt entdeckt/nicht im Besitz; das Bild des Katalogs bleibt davon getrennt. Gleichzeitig bleiben die beiden gleichnamigen Banshee-Varianten getrennt. Prä-Migrationsbackup wurde erzeugt. Inline-JavaScript ist syntaktisch gültig.
- Die 316 Standout-Einträge sind **Fundortmarkierungen in Community-Daten**, keine offizielle Zahl einzigartiger Fahrzeuge. Gruppen-/Zählerangaben der App sind keine Garantie für eine vollständige Rockstar-Checkliste.
