# Produkt- und Designentscheidungen – GTA VI Companion

Stand: 08.12.2026. Ergänzend gilt die [chat-übergreifende Projektübergabe](GTA_PROJECT_HANDOFF.md) mit Quellen, Architektur, Backlog und Standprüfung. **Dies ist die dauerhafte Entscheidungsgrundlage für künftige Chat- und Coding-Sessions.** Bei Widersprüchen zwischen älterem Code, älteren README-Abschnitten und dieser Datei gelten die hier dokumentierten neueren Entscheidungen. Nicht als implementiert behandeln, was unten als offen markiert ist.

## Produktziel

Spoilerarmer, mobil nutzbarer Completionist-Guide für GTA VI, angelehnt an die Bedienlogik von **ACNH Guide 2**: Katalogeinträge aus verlässlichen Datenquellen ansehen und darüber den eigenen Spielstand abhaken. Nicht nur Autos und Waffen, sondern **alle sinnvoll sammelbaren, erhaltbaren oder freischaltbaren Dinge**, ausdrücklich einschließlich Kosmetik, Kleidung, Fahrzeugmods, Waffenaufsätzen, Sammelobjekten usw. Nicht jede Datenkategorie ist automatisch sinnvoll: nur mit belastbaren Katalogdaten anzeigen, keine erfundenen Items oder künstlichen 0/0-Zähler.

## Design (entschieden)

- Dunkles Lila als Grundfläche, Pink/Rosa und warme orangefarbene Akzente, weiche Verläufe, abgerundete Kacheln und Fortschrittsbalken. An den im Chat gezeigten Farbreferenzen und der bestehenden App orientieren; keine willkürliche Neugestaltung.
- **Sammlung ist die Start- und Hauptansicht**; bisherige Übersicht und Sammlung in einer Ansicht zusammenführen. Ein gesonderter Katalog mit duplizierter Funktionalität ist unerwünscht. Suche und Filter möglichst innerhalb der Sammlung.
- **Quests als eigener Navigationspunkt entfallen.** Aufgaben-/Missionsdaten können später im Katalog vorkommen, sofern verlässlich; das bedeutet *nicht*, dass eine separate Quests-Navigation zurückkommt.
- Kamera nur als eigener Hauptnavigationspunkt, wenn sie einen eigenständigen Zweck erfüllt. Wenn sie nur Gegenstände zur Sammlung erfasst, als Aktion innerhalb der Sammlung anbieten.
- Statistik/Fortschritt lieber in der Sammlung integrieren, statt eine weitere weitgehend redundante Ansicht.
- Technische Versionsnummer gehört nicht prominent in die Hauptüberschrift; besser unter Einstellungen/Info.
- Hierarchische Navigation wie im Spiel, z. B. **Sammlung → Vehicles/Fahrzeuge → Standouts → Ultra-Luxe/Mudder/Ripped & Shredded → konkretes Fahrzeug**. Spielinterne Gruppennamen beibehalten, soweit korrekt belegt. Kleider-/Kosmetik-Untergruppen analog.
- Galerie mit echten Vorschaubildern, Karten, Suche/Filtern und direkt bedienbaren Fortschrittshäkchen.

## Finale Navigationsentscheidung (08.12.2026)

**Verbindliche Zielnavigation (3 Hauptpunkte):**

1. **📚 Sammlung** – zugleich Startseite, Übersicht und Katalog. Oben kompakter Fortschritt für den aktiven Spielstand; darunter Kategorien, Unterkategorien, Gegenstandskarten, Suche und Filter. Keine zusätzliche Übersichtsseite mit denselben Kategorie-Kacheln und kein separater Katalog-Tab.
2. **📷 Kamera** – als bestehende eigenständige Erfassungsfunktion vorerst erhalten: Screenshot/Handyfoto aufnehmen oder hochladen, Katalogeintrag zuordnen und den *persönlichen* Fortschritt aktualisieren. Kein „selber erfasst“-Katalog als Parallelstruktur. Wenn Kamerafunktionen künftig komplett direkt in der Sammlung aufgehen, darf dieser Tab entfallen, ohne die Foto-Funktion zu streichen.
3. **⚙ Einstellungen** – Spielstandverwaltung, Datenquellen und Aktualisierung, Import/Export, technische Informationen und Versionsnummer.

**Aus der Hauptnavigation entfernen:** „Übersicht“ (geht in Sammlung auf), „Quests“ (hinfällig), eigenständiger doppelter „Katalog“ (falls sichtbar) sowie eigenständige redundante Statistikseiten. Vorhandene Spielstands-/Fortschrittsdaten nicht entfernen. Missionen nur bei vorhandener vertrauenswürdiger Datenquelle als Katalogobjekte, nicht als eigenes Quest-Menü. „Optionale Aufträge“ und „Verpassbare Inhalte“ bleiben als unbelegte Kategorien ausdrücklich entfernt; die Missable-/Risiko-Eigenschaft eines belegten Items und ein entsprechender Filter bleiben zulässig.

**Konkrete Sammlung-Startseite:** Spielstand und aussagekräftige zusammengefasste Fortschrittsanzeige direkt **über** den Kategorie-Kacheln (kein zusätzlicher Klick auf „Sammlung durchstöbern“). Kategorien mit Zähler/Balken, verschachtelte Unterkategorien nach tatsächlicher Spielhierarchie und Detailkarten mit zugeordnetem Katalogbild. Nur vorhandene Katalogdaten zählen; keine 0/0-Platzhalter als Fortschrittsangabe. Filter: entdeckt, nicht entdeckt, im Besitz (nur passende Kategorien), riskant und missable.

**Daten- und Statusprinzip gilt unverändert:** zentraler Katalog und persönlicher Layer pro Spielstand; Kategorien erhalten passende Marker. Fahrzeuge: entdeckt und im Besitz separat, verkauft/verloren bei Bedarf. Waffen: gefunden (ein Häkchen), kein Verkauf/unnötiger Besitzstatus. Referenzbild und eigenes Foto separat.

**Implementierungsstand (08.12.2026):** Die Navigation wurde in `index.html` umgesetzt: nur noch „Sammlung“, „Kamera“ und „Einstellungen“. „Sammlung“ ist der Standardtab, der bisherige Übersichts-Fortschritt steht über den Katalogkategorien, und ein erneuter Klick auf den Tab setzt die Untergruppen-Navigation zur Hauptsammlung zurück. Die Tabs „Übersicht“ und „Quests“ sind aus der Hauptnavigation entfernt; alte Spielstanddaten wurden nicht migriert oder gelöscht. Umsetzung in den Git-Commits `a1ddecf` und `3f1d09d`. **Nicht damit verwechselt werden:** Die kategoriespezifischen Fortschrittsflags, Katalog/Progress-Migration und gesamte neue Item-Detailseite sind weiterhin offene Aufgaben. Netlify-Live-Deployment gesondert prüfen.

## Datenmodell: Katalog UND Fortschritt strikt trennen (entschieden)

**Ein zentraler Katalogdatensatz pro Item** (möglichst stabile ID):
- ID, Name, Kategorie, Unterkategorie/Spielgruppe
- Beschreibung, Fundort/Freischaltbedingung
- Wiederbeschaffbarkeit und Missable-Risiko, jeweils **mit Verifizierungsgrad und Quelle**, keine pauschale Behauptung
- Bild/Thumbnail aus der zugelassenen Quelle, ggf. Spielwerte/Stats, Quellenlinks/Lizenz

**Pro Spielstand ein separater persönlicher Progress-Layer**, referenziert die Katalog-ID, ohne Katalogdatensätze zu duplizieren:
- entdeckt: bool; erworben/gefunden/besessen: bool, je nach Kategorie
- verkauft/verloren: bool, nur für passende Kategorien
- abgeschlossen: bool, nur für Aufgaben/Aktivitäten
- fotografiert: bool
- eigene Notiz, eigenes Foto, Datum der Entdeckung, Charakter Lucia/Jason/beide
- ggf. Zeitstempel weiterer Statusänderungen
- Mehrere unabhängige Spielstände, Import/Export und bestehende Markierungen beibehalten.

**Wichtig: Statusflags sind grundsätzlich unabhängig**; kein einzelner globaler Dropdownstatus mit `Offen/Entdeckt/Besessen/Erledigt/Verkauft/Verpasst` für alle Kategorien. Ein entdecktes und gekauftes Fahrzeug kann gleichzeitig „entdeckt“ und „besessen“ sein; nach Verkauf bleibt es „entdeckt“. Nutzer-Screenshots oder selbst erfasste Notizen möglichst einem vorhandenen Katalogeintrag zuordnen statt losen Doppeleintrag erzeugen. Falls wirklich unbekannt, als unbestätigt/temporär behandeln und später zusammenführen.

## Kategorienabhängige Interaktion (entschieden)

| Kategorie | Kernstatus | Weitere Status nur wenn sinnvoll |
| --- | --- | --- |
| Fahrzeuge | **Entdeckt** und **Besessen** getrennt | Verkauft/Verloren; Fotografie |
| Waffen & Ausrüstung | **Gefunden** bzw. Freigeschaltet (ein Häkchen; finden genügt) | kein pauschales „Verkauft“ |
| Kleidung, Outfits, Kosmetik, Tattoos, Masken, Brillen, Frisuren, Schmuck | **Gesammelt/Erhalten/Freigeschaltet** | kein generisches „Verkauft“ |
| Fahrzeugmods | Freigeschaltet/erhalten | Verbaut optional, nicht zwangsläufig Besitzlogik |
| Waffenaufsätze/-lackierungen | Freigeschaltet/erhalten | kein generisches „Verkauft“ |
| Sammelobjekte, Orte u. ä. | Gefunden/Entdeckt/Besucht, je nach tatsächlicher Spielmechanik | kein Verkaufsstatus |
| Missionen/Aktivitäten (nur mit geeigneten Daten) | Erledigt/Abgeschlossen | nicht als Fahrzeugbesitz behandeln |

Auf Kacheln nur **passende** Buttons und Fortschrittsbegriffe anzeigen. Gewünscht beispielsweise: Ultra-Luxe „2/19 entdeckt“, „1/19 besessen“ – zwei getrennte Zähler und ggf. Balken. Für Waffen „x/y gefunden“. Bei unbekanntem Nenner „Noch keine Katalogdaten“ statt 0/0. Nicht unbestätigte Daten als vollständigen Spielkatalog ausgeben.

## Bilder und Quellen (entschieden)

- **Echte Bilder aus den zugehörigen Datensätzen** nutzen, wenn Quelle/Lizenz und Bild-URL es erlauben. Vorhandene Felder wie `image_url`, `thumbnail`, `photo` und weitere Anbieterfelder bevorzugen.
- Persönlich hochgeladenes Foto ist **eigenes Foto im Fortschritts-Layer** und darf ein Katalogbild ergänzen, nicht automatisch als allgemeines, verifiziertes Katalogbild gelten.
- Bild, Name und Datensatz müssen zusammengehören. Fehlt ein verifiziertes Bild, neutrales Kategorieicon/Placeholder statt erfundenem, falschem oder beliebigem Bild.
- Quellen und Rechte/Lizenzen sichtbar respektieren. Mehrere vorhandene geeignete Datenbanken/Anbieter zusammenführen, IDs deduplizieren. Fortschrittsdaten dabei niemals überschreiben.
- Wiederbeschaffbarkeit/Missable nicht aus allgemeinem Bauchgefühl ableiten: pro Item prüfen oder sichtbar „Unbekannt/nicht verifiziert“ angeben.

## Präzisierte Screens / Navigation und Felder (Nachtrag 08.12.2026)

### Sammlung: Kategorien und Unterkategorien

- Startseite zeigt **Kategorie-Kacheln mit Icon, tatsächlicher Anzahl und Fortschrittsbalken** (keine separaten, redundanten Übersicht-/Katalog-/Sammlungstabs).
- Klick auf **Fahrzeuge** zeigt die **belegten spielinternen Untergruppen** als Kacheln, etwa Standouts, Ultra-Luxe, Mudder und Ripped & Shredded; die tatsächliche Verschachtelung **nach Datenquelle/Spielstruktur** bestimmen, nicht Gruppen künstlich als Geschwister oder Untergruppen erfinden.
- Jede Untergruppen-Kachel hat Icon, Zahl und relevante Fortschrittsbalken; **Fahrzeuge** getrennt „entdeckt/gesamt“ und „besessen/gesamt“, andere Kategorien nur passende Kennzahlen.
- Die Oberfläche enthält Filter für alle, entdeckt, nicht entdeckt, im Besitz (wo sinnvoll), riskant und missable (nur als **Eigenschaft** von Items, nicht als wieder eingeführte eigene Kategorie). Filter mit fehlender Bedeutung in einer Kategorie ausblenden.

### Item-Detailseite

- Referenzbild aus Datenquelle, Name, Basisfahrzeug (sofern belegt), Beschreibung, Fundort/Freischaltung, Stats, Wiederbeschaffbarkeit und belegte Warnung.
- Kategorienabhängige **Checkboxen/Schalter**, keine allgegenwärtige Liste mit sinnlosen Optionen. **Fahrzeug:** Entdeckt, Im Besitz, Verkauft/Verloren; zusätzlich „Foto hinzugefügt“ als aus vorhandenem Nutzerfoto abgeleiteter Indikator und „Als riskant markieren“ als **persönlicher Warnmarker**, getrennt von quellengeprüftem Missable-Fakt. Verkauf/Verlust führt zu nicht mehr im Besitz, aber Entdeckung bleibt erhalten.
- Persönliches Foto hochladen, persönliche Notiz bearbeiten/speichern und optional Entdeckungsdatum/Charakter dokumentieren. Warnmarker ist nicht automatisch ein objektiv verifizierter Fakt.
- Bei **Waffen** ist „Gefunden“ ausreichend und soll nicht zusätzlich „Besessen“ verlangen. Ein Item kann erst dann als abgeschlossen gezählt werden, wenn sein kategorietypischer Kernstatus erfüllt ist.

### Bilddarstellung: zwei explizit getrennte Rollen

1. **Datenbank-/Referenzbild** = Bild des konkreten Katalogitems, mit Quellen-/Lizenzbezug; auf Kacheln und Detailseite anzeigen, sofern vorhanden.
2. **Eigenes Beweisfoto** = Nutzerscreenshot/Handyfoto im persönlichen Spielstand-Layer. Auf Detailseite **zusätzlich** separat anzeigen, nicht Referenzbild ersetzen und nicht global allen Spielständen zuschreiben.
3. Ohne zulässiges Katalogbild Icon-Placeholder; niemals frei erfundenes Bild einer anderen Variante.

### Zieldatenmodell / Schnittstellenvertrag (Konzept, noch nicht migriert)

`catalog_items` (Stammdaten): `id`, `name`, `category`, `subcategory`, `type`, `description`, `location`, `obtain_method`, `reacquirable`, `missable`, `warning_text`, `image_url`, `thumb_url`, `stats`, `source`. Zusatzfelder für Quellenqualität/Lizenz und Basisfahrzeug, sofern vorhanden. `reacquirable`/`missable` unterstützen **unbekannt** (nicht automatisch false setzen).

`user_progress` (pro `save_id` + `item_id`, eindeutige Kombination): `save_id`, `item_id`, `discovered`, `owned`, `sold`, `lost`, `completed`, `photo_added`, `user_photo`, `notes`, `character`, `updated_at`; optional `discovered_at`, `user_risk_flag` und weitere kategoriespezifische Flags. `photo_added` sollte konsistent aus dem vorhandenen Bild ableitbar sein. Diese Tabelle ist ein **konzeptionelles Schema**, keine Behauptung über eine schon vorhandene Supabase-DB. Weiterhin lokale Spielstände zuverlässig erhalten, bis Speicherort und Migration explizit implementiert/getestet wurden.

### Umgang mit „selber erfasst“ und Migration

- Keine **eigene lose Sammlungskategorie** „selber erfasst“: bei Foto/Erfassung zuerst anhand eindeutiger ID oder überprüfter Merkmale zu `catalog_items` matchen, dann nur `user_progress` ändern.
- Alte lose Einträge **nicht löschen**; sicher migrieren/zuordnen. Bei mehrdeutigem Match Nutzerbestätigung verlangen, ohne unbemerkte Duplikate oder falsche Besitznachweise. Nicht zuordenbare Funde als temporär/unbestätigt markieren, ohne als offizielle Katalogitems auszugeben.
- Die gewünschten bestehenden Datenquellen für Fahrzeuge, Waffen, Mods, Kleidung und Kosmetik nutzen; Bilder nur aus passenden Bildfeldern. Fortschrittslayer darf beim Datenupdate niemals zurückgesetzt werden.

### Vereinbarte Umsetzungsreihenfolge (noch Aufgaben, keine Erfolgsmeldung)

1. Sammlung-/Katalogansicht zu ACNH-ähnlichen Kategorien/Unterkategorien mit korrekten Zählern umbauen.
2. Status als unabhängigen, kategorietypischen User-Layer modellieren und mit vorhandenen Spielständen kompatibel migrieren.
3. Detailseiten mit Katalogbild **plus** separatem eigenem Foto, Warnmarker und Notiz gestalten.
4. Bestehende eigene Einträge zum zentralen Katalog matchen; unklare Zuordnung bestätigen lassen.
5. Warnlogik nur auf belegte Risiken / klar als unbekannt ausgewiesene Fälle anwenden; persönliche Warnmarker nicht als Quellenfakt ausgeben.

**Konfliktauflösung:** Die ältere Beispielaufzählung „Quests“/„missable Content“ bezeichnet mögliche Katalogeigenschaften bzw. belegte Inhalte, **nicht** die abgeschaffte Quests-Hauptnavigation oder die zwei ausdrücklich entfernten Kategorien „Optionale Aufträge“/„Verpassbare Inhalte“.

## Explizit entfernte Funktionen/Kategorien (entschieden am 08.12.2026)

- **„Optionale Aufträge“** und **„Verpassbare Inhalte“** als Sammlungskategorien entfernen, weil kein belastbarer Quellenkatalog vorlag. Zuletzt in Git-Commit `19cffce` aus der sichtbaren Kategorisierung entfernt. Auch keine leeren Fortschrittskarten/Filter dafür anzeigen.
- Das heißt **nicht**, dass ein unabhängig belegtes Missable-Risiko auf einem bestehenden Item wegfällt: Risikohinweise gehören an das betroffene Item, nicht in eine künstliche Kategorie.
- „Tresore & Hinweise“ war bereits verborgen und darf nicht stillschweigend als „Verpassbare Inhalte“ wieder erscheinen.
- Quests-Navigationspunkt entfernen (falls noch im Code, **offen**).

## Umsetzungshinweise und Stand zum Zeitpunkt dieser Dokumentation

- Repository: `LarissaRickler/gta-vi-companion`; Netlify-Projekt `gta-vi-companion`. GitHub-Commits nach Netlify-Deploy separat prüfen; ein Commit ist kein Beleg für live geschaltete Seite.
- Aktueller Code ist weitgehend eine statische `index.html` plus `catalog.json`, `save-catalog.json`, Datenabruf über Netlify Functions. Lokale Spielstände wurden bisher u. a. unter `gta-vi-companion-v06` im Browser gespeichert. **Vor Umstellung Migration/Kompatibilität sicherstellen**; niemals alte Nutzermarkierungen ungefragt löschen.
- **Bereits teilweise implementiert:** Lila/Pink-Design, Galerie und Katalogbilder aus Bildfeldern, Kategoriehierarchie, lokale Spielstandsmarkierungen; Entfernen der zwei unbelegten Kategorien.
- **Noch nicht vollständig implementiert:** unabhängige Fortschrittsflags, vollständige Kategorie-spezifische Buttons und Zähler, durchgängige Normalisierung Katalog-ID ↔ Progress-Layer, endgültig vereinfachte Navigation/Startseite. Nicht so tun, als sei dies erledigt; nach Implementierung hier die Checkpunkte aktualisieren.
- Insbesondere bisherige README-Aussagen zu **universellen** „Entdeckt/Besessen“-Buttons sind ein **historischer Ist-Stand**, nicht das künftig gewünschte UX-Verhalten.
- Bei jeder neuen Änderung: erst diese Datei lesen; Entscheidungen und begründete Änderungen hier aktualisieren; Code und Fortschrittsdaten prüfen; git committen; Deploymentstatus getrennt berichten.


## Implementierungsstand – Korrekturen am 08.12.2026 (nach Nutzerfeedback)

**Im GitHub-Quellcode implementiert (noch nicht zwingend auf der Live-Site):**
- Hauptnavigation auf **Sammlung / Kamera / Einstellungen** reduziert, Start ist die Sammlung; Übersicht und Quests nicht mehr als Tabs. Siehe `index.html`.
- Kategorien und Fahrzeuguntergruppen: Standouts aus `vehicle_collection`, belegte Gruppen aus `standout_group` (z. B. Ultra-Luxe, Mudder, Ripped & Shredded); Standardfahrzeuge nach tatsächlich vorhandenem `cls`/Fahrzeugklasse statt einer riesigen flachen Liste. Ungeprüfte Standout-Untergruppe bleibt „Nicht zugeordnet“, niemals frei erfunden.
- Fortschrittsfelder in Sammlungskarten und Einzelansicht **nach Kategorie**; unabhängige Häkchen für Fahrzeuge (entdeckt, im Besitz, verkauft/verloren) und z. B. ein „Gefunden“-Häkchen bei Waffen. Neue `progress`-Flags werden zusätzlich im vorhandenen lokalen Spielstand gespeichert; historische `status`-Werte bleiben lesbar. Verkauf setzt Besitz zurück, nicht Entdeckung.
- Filter im Sammlungsbrowser: entdeckt, nicht entdeckt, im Besitz (nur Fahrzeuge), riskant und missable. Riskant enthält explizite persönliche Markierungen sowie belegte Risiken; unbekannt ist nicht automatisch missable.
- Einzelansicht mit Quellenbild (falls vorhanden) **plus separatem persönlichen Beweisfoto** und speicherbaren persönlichen Notizen; eigenes Foto fließt nicht in den zentralen Bildkatalog. Bei identischen Namen/Kategorien kann ein anderer Kataloganbieter fehlende Referenzbilder ergänzen. Bildzuordnung nie erraten.
- Kategorie- und Untergruppenzähler verwenden den kategorietypischen Fortschritt, bei Fahrzeugen getrennt entdeckt/im Besitz. JavaScript-Syntax erfolgreich kompiliert; Kernfälle für Waffen, Fahrzeugverkauf und Untergruppenzuordnung getestet.

**Offene Punkte und Grenzen:**
- Der geprüfte lokale `catalog.json` enthält **nur zwei** eingebettete individuelle Bilder, für Purple Drank Emerus und DIY Chavos. Zahlreiche andere Fahrzeuge haben kein echtes nutzbares Bildfeld. Der Code zeigt vorhandene zulässige Anbieterbilder, erstellt **keine erfundenen Fahrzeugbilder**. Zusätzliche echte Bilder benötigen gesicherte Quelle, Lizenz und richtige Item-Verknüpfung.
- Die konkrete hierarchische Gruppierung hängt vom Importkatalog ab. Unverifizierte Standout-Gruppen bleiben ausdrücklich unzugeordnet. Die Standouts-/Standardfahrzeuge-Logik ist jetzt verbessert, die Spielhierarchie kann bei neuer belegter Quelle weiter präzisiert werden.
- **Deployment separat prüfen**: Beim Nachsehen war auf Netlify noch der Deploy vom **08.12.2026 09:51 UTC** (`025f1ae7`) veröffentlicht – älter als die GitHub-Korrekturen. Die GitHub-Commits allein machen die Änderungen auf `gta-vi-companion.netlify.app` noch nicht sichtbar.
- Dies ist eine kompatible Frontend-Erweiterung des bestehenden lokalen Spielstandmodells, **noch keine vollständige SQL/Supabase-Migration** zu physischen `catalog_items`- und `user_progress`-Tabellen. Alte unzugeordnete Nutzereinträge werden nicht automatisch gelöscht. Deduplizierung und mehrdeutige Zuordnungen bleiben als eigene Aufgaben.


## Suche und Kamera – Beschluss und Implementierung (09.12.2026)

- **Entwicklungsablauf:** Weitere Features zuerst gesammelt entwickeln, testen und danach bewusst deployen; aktuell keinen automatischen Netlify-Deploy auslösen.
- **Bestehende Kamera-Funktion:** Foto aufnehmen oder hochladen, lokal mit **Tesseract.js** Text erkennen, identifizierten Namen aus den importierten Katalogdaten vorschlagen, Treffer **vom Nutzer bestätigen lassen**, dann persönlichen Spielstand aktualisieren. Dafür ist keine kostenpflichtige KI-API notwendig. **Grenze:** reine visuelle Objekt-/Fahrzeugerkennung ohne lesbaren Namen ist nicht implementiert; dafür wäre ein Bildmodell oder eine externe Vision-API nötig. Die OCR ist empfindlich gegenüber unscharfen Screenshots, Spiegelungen und schlechter Beleuchtung.
- **Im Code ergänzt:** Die normale Sammlungssuche und die manuelle Katalogsuche im Kamera-Tab verwenden eine priorisierte, tippfehlertolerante Suche (exakt > Präfix > Teiltext > ähnliche Schreibweise, mehrwortige Suchbegriffe, 1–2 vertauschte/fehlende/falsche Zeichen). Für sehr kurze Eingaben keine aggressive Fuzzy-Suche. Passende Vorschläge werden angezeigt, **nie automatisch als Besitz/Fund markiert**. Tests u. a. für „EMRUUS“ → „Emerus“, „Purpel Drank“ → „Purple Drank Emerus“ und „Bert Nuts“ → „Beer Nuts Yosemite“ durchlaufen.
- **OCR-Katalog:** Foto-Textabgleich und bestätigte Speicherung betrachten jetzt auch den importierten `saveCatalog` (Kosmetik, Kleidung, Gegenstände), nicht nur Fahrzeug-/Online-Teilkataloge. Fehlende Bilddaten lassen sich dadurch nicht automatisch visuell erkennen.
- **Projektübergreifende Suchregel:** Auch andere Apps sollen Suchbegriffe mit üblichen Tippfehlern, ähnlichen Namen, Wortvarianten und vertauschten Zeichen finden und nach Relevanz ordnen. Für das unabhängige Projekt **Nebenbei** ist diese Anforderung in `LarissaRickler/nebenbei/docs/search-quality.md` dokumentiert. Die dortige React-Implementierung ist **noch offen**.
- **Status:** GitHub-Code geändert, reine JavaScript-Syntax und mehrere Suchfälle geprüft; dies ersetzt weder eine vollständige Browser-/End-to-End-Prüfung noch einen bewusst später auszulösenden Netlify-Deploy.

## Abnahmekriterien für die nächste Implementierung

1. Waffenkarte zeigt **„Gefunden“**, nicht „Besessen/Verkauft“; nach Häkchen korrekt als gesammelt gezählt.
2. Fahrzeugkarte zeigt **Entdeckt + Besessen** unabhängig. Verkauf nimmt Besitz zurück, aber nicht die Entdeckung.
3. Bei Untergruppen wie **Ultra-Luxe** sind „entdeckt/gesamt“ und „besessen/gesamt“ korrekt und getrennt.
4. Existierende Nutzer-Spielstände behalten ihre Markierungen nach dem Update.
5. Verfügbares, korrekt zugeordnetes Katalogbild erscheint auf Karten und Detailseiten; fehlende Bilder verwenden neutralen Fallback.
6. „Optionale Aufträge“ und „Verpassbare Inhalte“ kehren nicht als eigene Kategorien zurück; kein Quests-Hauptnavigationspunkt.
7. Keine erfundenen Katalogdaten oder unbegründeten 0/0-Fortschrittswerte.


## Git als Quelle der Wahrheit und Hosting (10.12.2026)

- Der Stand in `LarissaRickler/gta-vi-companion` auf `main` ist die maßgebliche Produkt- und Codequelle. Netlify ist die produktive Web-App und führt die Netlify Function für externe Katalog-Refreshes aus.
- ChatGPT Sites ist ein zusätzlicher statischer Ableger, kein unabhängiger Produktstand. Jede inhaltliche Sites-Aktualisierung muss aus einem festgehaltenen GitHub-Commit gebaut werden; automatischer Sync ist nicht eingerichtet. Sites wurde zuletzt aus GitHub `main` Commit `1098f9d` als Version 5 statisch veröffentlicht. Netlify-Status für spätere Fahrzeugzuordnungs-Commits separat prüfen.
- Sites kann Netlify Functions nicht ausführen. Live-Refreshes über `/.netlify/functions/catalog` sind daher auf Sites nicht verfügbar; lokale Kataloge/Fallbacks bleiben enthalten. Keine Secrets oder persönlichen Spielstände in Git dokumentieren.
- Browser-Spielstände sind nicht Teil der Single Source of Truth im Git: Local Storage ist getrennt nach Domain/Origin. Vor Wechsel zwischen Netlify und Sites exportieren/importieren; die alte Sites-Version mit Schlüssel `vice-city-collection-v1` wurde nicht automatisch in das aktuelle Git-App-Format migriert.
- Neu gemeldetes offenes Feedback: Zoomsteuerung für Live-Kamera in der Erfassung. Vor Implementierung Browser-/Gerätefähigkeit prüfen und Zoom nur anzeigen, wenn die Kamera einen Zoom-Regler unterstützt.
