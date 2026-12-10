# GTA VI Companion – Chat-übergreifende Projektübergabe / vollständiger Kontext

**Stand: 08.12.2026.** Zuerst dieses Dokument und [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md) lesen. Grundlage: aktuelle GTA-Chats, zurückliegende GTA-Chatentscheidungen sowie Repository/README/Frontend zum Dokumentationszeitpunkt.

> **Wichtig:** Dieses Dokument trennt **verbindliche Nutzerentscheidungen**, **technischen Ist-Stand**, **externe Quellenangaben (prüfpflichtig)** und **noch offene Umsetzung**. Historische Vorschläge oder AI-Antworten sind nicht automatisch verifizierte Spieldaten. Bei Widersprüchen entscheidet die neueste explizite Nutzerentscheidung, insbesondere die Entfernung unbelegter Kategorien.

## 1. Vision, Ziel, Umfang

- Mobil nutzbarer, spoilerarmer GTA-VI-Completionist-/Sammlungs-Guide für PS5/Story Mode, funktional an **ACNH Guide 2** angelehnt.
- Vollständige Sammlung *aller belegbar sammelbaren, erhaltbaren, auffindbaren, freischaltbaren oder abschließbaren* Dinge anstreben: Fahrzeuge und besondere Varianten, Waffen und Aufsätze, Fahrzeugmods, Kleidung, Outfits, Masken, Brillen, Schmuck, Frisuren/Bärte, Make-up, Tattoos, Sammelobjekte, Orte/Aktivitäten, sonstige konkret belegte Inhalte.
- Keine erdachten Funde, Missionen oder Hinweise; fehlende Daten als unbekannt kennzeichnen; Katalogabdeckung ist nicht identisch mit tatsächlichem 100-%-Spielfortschritt.
- Spielerinnen und Spieler sollen vorhandene Items durch Abhaken verfolgen, **nicht dieselben Daten manuell als neue Einzelobjekte pflegen**.
- Nutzer wollte „möglichst alle“ Inhaltsklassen einschließlich Missionen und Missables. **Spätere explizite Änderung**: keine eigenständige Quests-Navigation; keine Kategorien „Optionale Aufträge“/„Verpassbare Inhalte“ ohne verlässliche Grundlage. Belegte Missionsdaten dürfen als gewöhnliche Katalogobjekte erscheinen; `missable` ist **Item-Eigenschaft/Filter**, keine künstliche Kategorie.

## 2. Visual Design und Navigation – verbindlich

- Bestehendes Design erhalten: **dunkles Lila**, **Rosa/Pink** und **Orange** als Akzente, weiche Verläufe, gerundete Kacheln; keine abrupte Stiländerung.
- Finale **Hauptnavigation**: **Sammlung** · **Kamera** · **Einstellungen**.
- „Übersicht“ + „Sammlung“ + ggf. redundanter „Katalog“ zu **einer einzigen Start-/Sammlungsansicht** vereinen; **Quests** nicht als Tab. Statistik nur direkt in der Sammlung; Versionsnummer dezent in Einstellungen.
- Kamera bleibt derzeit sichtbar, solange die Aufnahme-/OCR-Funktion eigenständig genutzt wird. Ihr Zweck ist **Katalogtreffer finden und persönlichen Fortschritt aktualisieren**, kein paralleler selbst erfasster Objektkatalog. Bei späterer Integration der Kameraaktion in Sammlung ist ein eigener Tab verzichtbar.
- Sammlung startet mit **gewähltem Spielstand** und aussagekräftigem Fortschritt (keine 0/0-Fantasie); unmittelbar darunter **Kategorien-Kacheln mit Icon, tatsächlicher Anzahl und Balken**.
- Navigation durch Unterkategorien folgt **nachweislich vorhandenen Spielgruppen**, zum Beispiel Fahrzeuge → Standouts → Mudder, Ultra-Luxe, Ripped & Shredded oder andere reale Gruppen → Einzelgegenstand. Keine künstliche oder doppelte Schachtelung. Andere Kategorien (z. B. Kleidung) ebenfalls sinnvoll untergliedern.
- Item-Galerie: Bild, Name, Unterklasse/Basis, kompakte kategoriespezifische Häkchen; Detailseite: Referenzbild, Name, Basisfahrzeug (sofern belegt), Beschreibung, Fundort/Freischaltung, Stats, Wiederbeschaffbarkeit, Quellen und ggf. Warnung.
- Filter **Alle**, **Entdeckt**, **Nicht entdeckt**, **Im Besitz** (nur passend), **Riskant** (persönlich oder tatsächlich belegt differenziert), **Missable** (nur mit belegt/validiert oder klarer Unbekannt-Kennzeichnung); unpassende Filter ausblenden.

## 3. Zentrales Datenmodell und Speicherschichten – verbindlich

**Katalog / Stammdaten** (`catalog_items`, konzeptioneller Tabellenname):
`id`, `name`, `category`, `subcategory`, `type`, `description`, `location`, `obtain_method`, `base_vehicle`, `reacquirable`, `missable`, `warning_text`, `image_url`, `thumb_url`, `stats`, `source`, `source_url`, `license`, `verification_status`. Provenienz und Quelle je Eigenschaft/Item erhalten. Unbekannte boolesche Risikofakten **null/unknown** statt ohne Beleg false.

**Persönlicher Fortschritt** (`user_progress`, konzeptionell, eindeutig `save_id + item_id`):
`save_id`, `item_id`, `discovered`, `owned`, `sold`, `lost`, `completed`, `user_photo`, `notes`, `character`, `discovered_at`, `updated_at`, `user_risk_flag` und ggf. kategoriespezifische Felder. `photo_added` vom tatsächlichen vorhandenen eigenen Foto ableiten. Spielstand-Daten strikt vom Quellkatalog trennen.
- **Unabhängige Statusflags** statt einer einzigen universellen Statusauswahl `Offen/Entdeckt/Besessen/Erledigt/Verkauft/Verpasst`.
- **Fahrzeuge:** „Entdeckt“, „Im Besitz“, ggf. „Verkauft / verloren“. Verkauf/Verlust = nicht mehr im Besitz, aber Entdeckung bleibt historisch erhalten. Zwei getrennte Fortschrittszähler/Balken, etwa Ultra-Luxe **2/19 entdeckt** und **1/19 besessen** (nur Beispielzahlen, keine echten Daten).
- **Waffen:** „Gefunden“ bzw. „Freigeschaltet“ genügt; kein pauschales „Besessen“ oder „Verkauft“. **Kleidung/Kosmetik/Outfits:** gesammelt/erhalten/freigeschaltet. **Mods:** freigeschaltet/erhalten; „verbaut“ optional. **Sammelobjekte:** gefunden; **Aufgaben/Aktivitäten:** erledigt, sofern Daten belegbar.
- Status wird als nutzerseitige Entscheidung gespeichert. **Eigene Risikomarkierung** getrennt von recherchierter Missable-Information, die Nachweis und Status braucht.
- Fotos/Notizen als **Layer auf dem Katalogitem**. Keine generelle „selber erfasst“-Liste oder unverbundene Duplikate.

## 4. Bilder / Belege – verbindlich

- **Referenzbild** = korrekt zum Item gehöriges Bild aus Katalog-/API-Daten, nur bei zulässiger Wiederverwendung; mögliche Bildfelder `image_url`, `thumbnail`, `photo`, `image`, Anbieter-Unterfelder. Ansonsten **passendes neutrales Icon**, niemals zufälliges/ähnliches falsches Fahrzeugbild.
- **Eigenes Beweisfoto** = optionaler Screenshot/Handyfoto vom Fernseher oder Ingame-Screenshot, **nur für den jeweiligen Spielstand**, neben Referenzbild anzeigen. **Nicht** ohne Freigabe zur globalen Katalogquelle umdeuten.
- Besonders nützlich für besondere Fahrzeugvarianten, Waffenvarianten, Kleidung, Outfits, Make-up, Tattoos.
- Eigene Fotos dürfen durch Kamera/OCR einen bestehenden Treffer vorschlagen; automatische Zuordnung oder Besitzannahme **nie ohne bestätigten Match**. Mehrdeutiges Matching zur Nutzerbestätigung anbieten.

## 5. Migration und Datenintegrität – verbindlich

- **Alte Daten bewahren**: bestehende selbst erfasste Einträge, bereits gesetzte Entdeckt-/Besitz-Markierungen und vorhandene Fotos/Notizen nicht löschen.
- Durch stabile ID, `sourceId`, danach geprüften Name+Kategorie-Match auf Katalogobjekte zuordnen. Mehrdeutige Fälle isoliert/ausstehend belassen, keine automatische Verschmelzung; keinen offiziellen Katalogeintrag erfinden.
- Persönlicher Fortschritt pro Spielstand darf beim Wechsel der Datenquelle, Filterung, Refresh, Offline-Betrieb, Spielstandwechsel oder Git-Update nicht verschwinden.
- Vor Migration JSON-Backup/Schema-Version, lesender Kompatibilitätsweg, idempotente Migration, Tests mit historischen `Offen/Entdeckt/Besessen/Erledigt/Verkauft/Verpasst`-Werten sowie Mehrfach-Spielständen.
- Alte App speichert im Browser unter `gta-vi-companion-v06` (localStorage); aktuelle PWA hat Service Worker/Offline-Cache. **Supabase ist für dieses GTA-Projekt nicht als produktiver User-Progress-Speicher nachgewiesen**. Tabellen sind Zielmodell, nicht Bestandsbehauptung.

## 6. Risiko, Spoiler, Warnungen

- „Verpassbar“ ist ein **nachgewiesenes Itemattribut**; `missable` / `reacquirable` können ja/nein/**unbekannt** sein. Frei formulierte Warnung, `source_url`, `verification_status`, `available_from`, `available_until`, `spoiler_free_hint`, `solution` als sinnvolle Zusatzfelder.
- Bei unbestätigter Wiederbeschaffbarkeit **keine erfundene definitive Warnung**. Wenn Warnung nötig, klar „nicht verifiziert“ oder „vor Verkauf prüfen“. Fehlender Warnhinweis ist keine Verkaufsgarantie.
- Spoilerfreier Modus: Kapitelgrenzen respektieren; Hinweis und vollständige Lösung trennen. Keine unbelegten Beispiele wie „Donnies Trailer“ als echte bewiesene Mission präsentieren.
- „Optionale Aufträge“ und „Verpassbare Inhalte“ wurden am 08.12.2026 aus sichtbaren Kategorien/Filterkarten entfernt, weil kein belastbarer Katalog vorlag; **nicht ohne neue bewertete Quellenentscheidung zurückbringen**. Der spätere Vorschlag, „Verpassbare Inhalte“ aufgrund einer API erneut als Kategorie einzuführen, **war ein Vorschlag, keine ausdrücklich bestätigte Umkehrung** der Entscheidung. Missable-Filter bleibt gewünscht.

## 7. Quellenlandschaft / Priorisierung / Rechtesituation

### Schon in Repository/README dokumentierte Quellen (Ist-Stand überprüfen)
- **`catalog.json`**: ursprünglicher Offline-Fahrzeug-/Waffenkatalog, u. a. aus **outlawdb** (CC BY-SA 3.0 laut README).
- **`save-catalog.json`**: umfangreiche Spielstand-Itemdaten aus `NotHGM/gta6-hash-database` (MIT laut README); Namen/Hypothesen zu Items sind **nicht automatisch geprüfte Fundorte**.
- **GTA Atlas** `https://atlasgta.com/data/` (CC BY-SA 4.0 laut README) und **GTA6Gang** `https://gta6gang.com/pages/gta6-open-data.html` (CC BY 4.0 laut README) werden über Netlify Functions eingebunden; Zugänglichkeit/konkrete Felder live überprüfen.
- **GTA Town** `https://gtatown.com/creators/data`: experimenteller Browser-Direktabruf; CORS/ToS und Nutzungsrechte prüfen, keine unzulässige API-Weiterveröffentlichung.
- **VCML Fits** `https://vicecitymedialab.com/en/database/fits`: relevante Kosmetik-/Outfitdaten, noch kein frei nachgewiesener Importweg.
- Weitere diskutierte Recherchequellen: **GTADB**, **GTABase**, **MapGenie**, **GTAVIMap**, **GTA6 Atlas** sowie Reddit-Communityfunde. Reddit ist kein alleiniger Nachweis für Katalogwahrheit.

### Neue Kandidaten aus dem GTA-Chat vom 08.12.2026 (noch nicht integriert)
1. **Vice-City.app** `https://vice-city.app/developers`: externe Community-JSON-/REST-API mit OpenAPI und MCP-Server `https://vice-city.app/developers/mcp`. Dargestellte Endpointzahlen aus der Entwicklerdokumentation zum Recherchezeitpunkt: `/vehicles` **434**, `/standout-vehicles` **300**, `/weapons` **258**, `/missions` **202**, `/collectibles` **109**, `/outfits` **15**, `/challenges` **80**, `/completion` **35**. Weitere genannte: `/map/pins`, `/secrets`, `/codes`, `/heists`, `/tips`; **Endpoints, Counts, vollständige Datenfelder und Zugriff vor Implementierung live prüfen**, sie können sich ändern. Kostenloser API-Key laut Website angeboten; aktuelle Tarife/Rate Limits, Bildrechte und erlaubte Weiterverbreitung schriftlich prüfen. **Nicht ohne gültige Lizenz/API-Key in Git oder Frontend einchecken.**

**Aktuelle API-Dokumentationsprüfung (08.12.2026):** Die vice-city.app-Entwicklerseite nennt explizit: **Die API liefert keine Bilder**. Sie ist daher für Stammdaten geeignet, aber **nicht alleinige Bildquelle**. Weitere Rechteklärung für externe Bildquellen ist erforderlich. Das Gratisangebot ist laut aktueller Planübersicht auf **5 Requests/Tag, 25 Resultate/Seite** begrenzt; der Demo-Key `vc_demo` gibt nur die ersten 5 Datensätze je Liste zurück. API-Key im Netlify-Server/Function-Secret, **nicht im Clientcode oder Git**. Der ausgewiesene Developer-Preis ist in der Website derzeit widersprüchlich zwischen Plan-/FAQ-Text (Aktionspreis vs. 4,99 €); **keinen festen Preis zusagen**. Quellen: https://vice-city.app/developers und https://vice-city.app/developers/mcp (Stand der Prüfung). 

2. **Open GTA 6 Map** `https://github.com/fbritoferreira/gta6`, JSON `https://fbritoferreira.github.io/gta6/assets.json`: mögliche offene Map-/Fundort-/Screenshot-Daten. Repo, konkretes Lizenzdokument, Quelldaten, Nutzungsrechte, Vollständigkeit und Schema vor produktivem Import verifizieren. Koordinaten/Kategorien können mit Katalog-IDs gematcht werden; Map-Marker sind keine automatischen Besitznachweise.
3. **Vorgeschlagene Kombination:** vice-city.app für Stammdaten, Open GTA 6 Map als Ergänzung und bestehende Offlinequellen als Fallback; **noch keine abschließend beschlossene oder implementierte Datenquellenmigration**. Mehrquellen-Deduplizierung, Quellenrangfolge, Lizenz-/Attributions- und Spoilerschutzregeln zuerst definieren.

**Wichtig:** Vorherige AI-Antworten enthielten Detailangaben über Preise (z. B. 4,99 €/Monat), Map-Pin-Anzahlen (10.273) und ein bestimmtes Update am 04.12.2026. Diese Angaben **nicht ohne erneute konkrete Überprüfung** als gesicherte Fakten in UI/Dokumentation oder eine Produktentscheidung übernehmen. Auch Behauptungen über „alle verpassbaren Missionen“ und einzelne Beispiele sind ohne Einzelquellenprüfung unbewiesen.

## 8. Technischer Stand & Infrastruktur (Stand GitHub-Inspektion 08.12.2026)

- GitHub: `https://github.com/LarissaRickler/gta-vi-companion` (Branch `main`); Netlify-Projekt `gta-vi-companion`, Web-App `https://gta-vi-companion.netlify.app`.
- Statische `index.html` mit CSS/JS, `catalog.json`, `save-catalog.json`, `netlify/functions/catalog.js`, `sw.js`, `manifest.webmanifest`, `_headers`, `THIRD_PARTY_LICENSES.md`, `netlify.toml`.
- **In aktuellem Code implementiert**: 3 Haupttabs Sammlung/Kamera/Einstellungen; Sammlung als Starttab; Katalog-/Kategoriegalerie mit Fortschrittsbalken; Fotos aus definierten Datenfeldern sofern vorhanden; Kamera/OCR samt manueller Treffersuche; lokales Speichern, Export/Import, mehrere Spielstände; Quellenladefunktionen.
- **Noch nicht vollständig implementiert**: unabhängige kategorietypische Statusflags und Datenmodellmigration; zwei Bilder explizit getrennt in allen Details; riskant/missable-Filter; robuste kataloggebundene Foto- und Altbestandsmigration; zweifache Fahrzeugzähler; neue API-Integration. Derzeitiger Code nutzt teils weiterhin eine universelle Statusliste und alte `slot().items`-Objekte, die Katalog- und Nutzerdaten mischen. **Nie „fertig“ behaupten, ohne Tests.**
- README enthält auch **historische** Versionsbezeichnungen (v1.16/1.18), die nicht automatisch dem aktuellen Stand der gewünschten UX entsprechen.
- **Git-Commit ist nicht gleich erfolgreicher Netlify-Produktiv-Deploy**. Nach Push Deploy-Status, Build-Logs und ausgelieferte Version prüfen; Service-Worker-Cache bei scheinbar alter UI berücksichtigen.
- Konkrete frühere Änderungen: Kategorien entfernt in Commit `19cffce`; Designgrundlage zuerst in Commit `501f162`; finale Navigationsentscheidung `dce64cd`; Navigation laut aktueller `DESIGN_DECISIONS.md` in Commits `a1ddecf`/`3f1d09d` umgesetzt.

## 9. Backlog, Prioritäten & Definition of Done

**P0 – Datenverlustfreiheit:** bestehende Spielstände sichern, Migration alter Einträge/Statuswerte spezifizieren und durch Tests absichern; keine stillen Datenverluste, auch nicht bei Kamera/OCR und Mehrfach-Spielstand.

**P1 – Semantisch richtiger Fortschrittslayer:** Referenz auf `item_id`, unabhängige boolesche Marker, Kategorie-Regeln, „Gefunden“ bei Waffen, doppelte Fahrzeugzähler, Statusumschaltung darf Entdeckung nicht löschen.

**P2 – Sammlungsgalerie/Details:** korrekte Untergruppen und Zahlen, Such-/Filterleiste, Item-Details mit Katalog- und eigenem Foto, Notiz, Basisfahrzeug, Stats, Quelle, persönliche Risiko-Markierung. Fallback für fehlende Bilder.

**P3 – Quellenintegration:** Kandidaten anhand Zugang, Lizenz, API, Feldern, Auth, Rate Limits und Qualitätsstatus testen; nur belegte Daten übernehmen. Möglichst viele reale Referenzbilder, saubere Mehrquellen-ID-Zuordnung, Attribution.

**P4 – Verlässliche Warnungen/Spoiler:** verifizierte `missable/reacquirable`-Fakten, Spieler-Kapitel und spoilerfreier Hinweis/Lösung, nur sinnvolle Warnungen.

**Abnahmetests:** Kategorienmenü nur Sammlung/Kamera/Einstellungen; Waffen zeigen „Gefunden“ statt „Besessen/Verkauft“; Auto kann entdeckt und besessen sein und bleibt nach Verkauf entdeckt; 2/19 und 1/19 als getrennte Beispielindikatoren; Bilder sauber zwei Rollen; eigene Notizen und Fotos bleiben nach Refresh/Spielstandwechsel; keine doppelten Item-IDs; Filter respektieren Kategorien; alte Spielstände und Backups funktionieren; fehlende Quellen nicht als 0/0 behandeln; kein Quests-Haupttab und keine zurückgeholten unbelegten Kategorien.

## 10. Hand-off für nächste Chat-/Coding-Session

1. **Immer zuerst** [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md), dieses Dokument und [../README.md](../README.md) lesen.
2. Aktuellen `main`-Code und Netlify-Deploy prüfen, nicht auf historische Chat-Antworten als Implementierungsbeleg verlassen.
3. Vor dem Coding Git-/Datenstand sichern; **keine neue Supabase-Tabelle als vorhanden voraussetzen** und keine Zugangsdaten in Git speichern.
4. Eine konkrete offene Aufgabe implementieren, lokale/static JS-Checks ausführen, historische Datenmigration testen, Dokumentationsstatus aktualisieren, Git-Commit liefern und Netlify-Deployment separat bestätigen.
5. Alte Absprachen nicht neu erfinden: die dokumentierten Entscheidungen und expliziten Negativ-Constraints gelten weiter, bis der Nutzer sie bewusst revidiert.


## 11. Konsolidierung der Entwicklungschats – 10.12.2026

Git ist die Single Source of Truth; neue Chats beginnen mit dieser Datei, DESIGN_DECISIONS.md und README. Entscheidungen und offene Aufgaben laufend im Repository dokumentieren. Die drei alten Freigabelinks konnten nicht vollständig ausgewertet werden; dieser Nachtrag sichert den verfügbaren Gesprächskontext, nicht sämtliche Originalnachrichten.

### Konkrete offene Aufgaben (Nutzermeldungen, nicht als behoben verifiziert)

- P0: Backup `gta-companion-backup.json` wurde als ungültig abgelehnt. Importformat diagnostizieren, kompatible Migration implementieren, Original sichern. Fortschritt nach „First Playthrough“ übertragen; Spielstand „Cc“ erst nach verifizierter vollständiger Übertragung entfernen. Keine persönlichen Backupdaten öffentlich in Git einchecken. Originaldatei muss für tatsächliche Migration verfügbar sein.
- P0: 13 falsch zugeordnete Standorte/Fahrzeuge laut Nutzer. Konkrete IDs anhand Originalbackup/Screenshots ermitteln; keine geratenen Zuordnungen. Alle 13 einzeln prüfen, Fortschritt/Fotos/Notizen erhalten.
- P1: Doppelte Sammlung auf Startseite. Nutzer meldete wiederholt Duplikat; Commit 32d1ba0f671dcb4950998eace677a0d63087fd9b entfernt redundante Überschrift. Live-Abnahme offen. Alternative Warnungsbutton für einzigartige/nicht wiederbeschaffbare Inhalte war ein Vorschlag, keine Pflicht zur Umsetzung.
- P1: Kamera-Zoom fehlt. Geräteunterstützung über MediaTrackCapabilities prüfen; bei fehlendem optischem Zoom geeigneten digitalen Fallback prüfen. Auf Mobilgerät testen.
- P2: GTABase-Karte https://www.gtabase.com/gta-6/map/ inklusive Geheimnissen als Kandidat prüfen. Nutzer möchte private, rechtmäßige Nutzung. Keine ungeklärte Daten-/Bildübernahme; Verlinkung als Alternative.
- P1: GitHub, Netlify und ChatGPT Sites auseinanderhalten. Sites-Projekt appgprj_6b185e8bd62481918761405f2461088a; Git maßgeblich. Nutzer wünschte zuletzt Änderungen live und teilweise Deployment zuerst. Tatsächlichen Deploy und ausgelieferte Version separat prüfen, keine Synchronisierung behaupten ohne Nachweis.

### Fortschrittskorrektur / jüngste bekannte Commits

DESIGN_DECISIONS.md dokumentiert neuere Implementierungen als Abschnitt 8: kategorietypische Statusflags, Filter, getrennte Fahrzeugzähler und Fotorollen im Code; vollständige Migration und Abnahme bleiben offen. 4f23a69 verbessert fehlertolerante Suche, 054601e erweitert OCR auf Item-/Kosmetikkatalog, 2818917 dokumentiert OCR und Suche. OCR lokal via Tesseract mit Bestätigung; keine reine visuelle Objekterkennung. 32d1ba0 entfernt redundante Sammlungsüberschrift. Diese Angaben belegen Git-Änderungen, nicht erfolgreiche Live-Tests.

### Chat-Aufbewahrung

Alte Chats sind für den dokumentierten Entwicklungsstand nicht erforderlich, aber vollständige Archivierung der Originaldetails und Anhänge ist nicht nachgewiesen. Vor endgültigem Löschen insbesondere Originalbackup und Screenshots mit den 13 Zuordnungsfehlern separat sichern. Keine Löschung durch den Assistenten. Dieser Nachtrag verändert keinen App-Code.


## 11. Aktueller Stand und Veröffentlichungen (10.12.2026)

- **Single Source of Truth:** GitHub-Repository `LarissaRickler/gta-vi-companion`, Branch `main`. Zuletzt geprüfter Commit: `32d1ba0f671dcb4950998eace677a0d63087fd9b` („Remove redundant collection header on collection landing page“). Der redundante Sammlungs-Kopf auf der Startseite ist damit entfernt.
- **Netlify-Produktion:** Projekt `gta-vi-companion`, Produktions-Deploy `6b19d56b5c18e2bf1378ca0b`, Status `ready`; deployter Titel entspricht Commit `32d1ba0`. Netlify bleibt die voll funktionsfähige Web-App mit `netlify/functions/catalog.js`.
- **ChatGPT Sites-Ableger:** Site „GTA VI Companion“, URL https://vice-city-collection.login-lmr.chatgpt.site, aktuell Version 5. Die Runtime-Dateien wurden aus GitHub `main` Commit `1098f9d` gebaut; Sites-Quell-Commit `219c5089c65060dd8fe4620de8d0a04b9d17494d` ist ein eigener Snapshot-Commit und **nicht** der GitHub-Commit. Sites synchronisiert nicht automatisch mit Git.
- **Sites-Funktionsgrenze:** Sites enthält die App und beide lokalen Kataloge, führt aber Netlify Functions nicht aus. Live-Refresh von GTA Atlas/GTA6Gang über `/.netlify/functions/catalog` funktioniert dort voraussichtlich nicht; dafür Netlify verwenden. Katalog-Fallback, lokale Spielstände und PWA-Dateien sind im Site-Bundle enthalten.
- **Daten getrennt halten:** Git enthält Code, Kataloge und Dokumentation, nicht die persönlichen Browser-Spielstände. Netlify und Sites haben getrennte Browser-Origin-Speicher; ein Spielstand auf der einen Domain erscheint nicht automatisch auf der anderen. Vor Chatlöschung, Gerätewechsel oder Domainwechsel Backups aus der jeweiligen App exportieren. Die frühere Sites-Version verwendete zusätzlich den Local-Storage-Schlüssel `vice-city-collection-v1`; eine Migration dieses alten Site-Spielstands zur Git-Version ist nicht implementiert.
- **Offenes Nutzerfeedback:** In der Kameraansicht fehlt ein Zoom während der Live-Kamera. Die Git-Version hat Starten/Aufnehmen/Stoppen und Foto-Upload, aber keine Zoomsteuerung; Umsetzung und Gerätekompatibilität sind offen.
- **Chatverläufe:** Produktentscheidungen und technischer Hand-off stehen in dieser Datei, in `DESIGN_DECISIONS.md` und `README.md`. Das ersetzt keine Anhänge, noch nicht eingecheckten Backups oder persönlichen Local-Storage-Spielstände. Vor dem Löschen eines Chats zuerst prüfen, ob er Screenshots, Backup-JSON oder nicht dokumentierte Anforderungen enthält; wichtige Dateien separat sichern.

### Katalog-Zuordnungsfix (10.12.2026)

- Commit `ee5b749`: In `allCollectionItems()` überschreiben ältere persönliche Fortschrittseinträge nicht länger die verfügbaren Katalogattribute `location`, `standout_group`, `vehicle_collection`, `group_verified`, `cls`, `maker`, `base_vehicle`, `obtain_method` und `source_kind`. Persönliche Statusflags, Fotos und Notizen bleiben bestehen. Der Fix betrifft die Zusammenführung bei der Anzeige; er ändert keine lokalen Browser-Spielstände.
- **Nicht als erledigt behandeln:** Die vom Nutzer gemeldeten 13 konkreten Falschzuordnungen sind ohne das Originalbackup bzw. eine Liste mit Soll-/Ist-Fahrzeugnamen und Orten noch nicht einzeln verifiziert. Ein korrekter Katalogwert ist Voraussetzung, damit der Merge-Fix die Anzeige korrigiert.
- **Abnahme offen:** Auf Netlify/ChatGPT Sites ausliefern, die betroffenen 13 Einträge mit Soll-/Ist-Zuordnung vergleichen und prüfen, dass Foto, Notizen, Entdeckt/Besitz nach Refresh und Spielstandwechsel erhalten bleiben. Sites-Version 5 wurde anschließend aus GitHub `main` Commit `1098f9d` veröffentlicht. Die 13 Einträge wurden damit live ausgeliefert; ihr Abgleich gegen Soll-/Ist-Werte aus dem persönlichen Backup bleibt offen. Netlify-Deploy für die aktuellen Fahrzeugzuordnungen separat verifizieren.


### 2026-12-11: Standout group research
All 13 previously unassigned catalog vehicles have named group matches from GTA6Sec; DriveShaft entries were also cross-checked with AlcastHQ. Source URLs are recorded per item. After the research, ChatGPT Sites version 5 was published from GitHub main commit `1098f9d`. This confirms deployment of the catalog snapshot, not that every mismatch in the personal backup is resolved. Backup sourceId mismatches and browser migration remain separate.
