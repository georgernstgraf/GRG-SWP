---
type: Decisions
title: Decisions (GRG-SWP)
description: Aktive technische und didaktische Entscheidungen des Unterrichts-Repos.
tags: [grg-swp, decisions]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:52:00Z }
status: stable
sources:
  - id: issue-14
    resource: https://github.com/georgernstgraf/GRG-SWP/issues/14
    title: 3AHWII: Prepared Lesson SA-01 — Security Awareness (Video-Fallstudien)
  - id: issue-16
    resource: https://github.com/georgernstgraf/GRG-SWP/issues/16
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest + Landing Page
---

# Decisions

Active architectural and technical decisions still in force.
Superseded decisions are relocated to HISTORY.md.

## 2026-12-22: Docs-Seitenleisten aus Lesson-Manifest, Navigator wird Landing Page (#16)

- **Choice:** Die Lernplattform bekommt das Docs-Sidebar-Pattern aus GRG-PMM
  (#65): links die globale Lesson-Navigation, rechts das In-Page-TOC (h2+h3)
  als zwei **klappbare Overlay-Panels** (natives `<dialog>` + `showModal()`,
  Standard zu, immer sichtbare Toggles ☰/≡ in `.site-chrome`). Datenquelle ist
  das neue Lesson-Manifest `assets/lessons.js` (Gruppen + Lessons mit
  `path`/`title`/`blurb`/`group`, ein Pfad pro Zeile); der Root-`index.html`
  wird zur Landing Page, deren Liste in `#lesson-index` `assets/nav.js` aus
  dem Manifest rendert. Neue Lessons werden im selben Commit **im Manifest**
  eingetragen. `assets/loader.js` lädt `lessons.js` vor `nav.js`; der
  Docs-Panels-Block (inkl. `.baustein`, `scrollbar-gutter: stable`,
  Print-Regel) steht am Ende von `assets/lesson.css`.
- **Why:** (1) Beamer-Nutzung: die 42rem-Lesespalte bleibt mit zugeklappten
  Panels frei, Overlay statt Push vermeidet Layout-Sprünge; (2) Manifest statt
  Hand-Liste: eine Quelle für Landing, Sidebar und aktuelle-Markierung;
  (3) Gating über dekodierten Pfadvergleich gegen `__SITE_ROOT__`: Landing und
  `unterricht/` bekommen die Navigation, TOC und `aria-current="page"` nur bei
  exaktem Manifest-Treffer — andere Pfade bleiben ohne Chrome.
- **Considered:** handgepflegte Lesson-Liste im `index.html` behalten;
  Push-Sidebar statt `<dialog>`.
- **Tradeoff:** Die Landing-Liste braucht JavaScript (No-JS-Hinweis);
  `<dialog>` setzt `HTMLDialogElement` voraus (Altbrowser behalten das alte
  Layout); die GRG-PMM-Referenz hat keinen Null-Guard für fehlendes TOC-Panel
  (Landing-☰ warf TypeError) — in GRG-SWP nachgezogen (siehe PITFALLS).

## 2026-11-10: Lernquiz Format 2.1 in GRG-SWP (#14)
- **Choice**: `assets/quiz.js` auf den PMM-Stand gehoben (dual mode): Lernquiz mit Checkboxen, Lösungsmenge per `data-richtig` an der Option (0–4 richtig), Begründung je Option per `data-grund`, „Überprüfen"/„Nochmal versuchen" je Frage, Infokugeln, Fisher-Yates-Shuffle; `.quiz--lern`-Styles in `assets/lesson.css` portiert (`--ok-bg`/`--err-bg` ergänzt). Lesson-Ablage konsequent `aufgabe.md` (statt `hausaufgabe.md` + Tages-README-Vorlage).
- **Reason**: create-lesson-Skill schreibt Format 2.1 als Quiz-Vertrag vor; PMM lief die getestete Implementierung schon. Altmodus (Radio, `data-loesung`) bleibt, damit die KM5-01…03-Lessons unverändert laufen.
- **Considered**: GRG-SWP-Quiz.js weiterentwickeln statt Portieren; ganzes PMM-lesson.css übernehmen.
- **Tradeoff**: Zwei Quiz-Modi leben parallel im Asset; das PMM-lesson.css wurde nicht übernommen (eigene Palette/Klassen von GRG-SWP), nur der Quiz-Block.

## 2026-07-26: 2+2-Lehrer-Split ab Jahrgang III
- **Choice**: Von 4 SWP-Wochenstunden (Jg V: 6) unterrichtet Georg 2 h (Bereiche OOP + Web + UML-Klassendiagramm), ein Kollege 2 h (Bereich PRE/Projektmanagement + übrige Modellierung).
- **Reason**: Kollege übernimmt den Projektmanagement-Teil; Georg die Softwareentwicklung.
- **Considered**: Alles bei Georg (Stand SJ 2025/26 in Jg II).
- **Tradeoff**: PRE-Lehrstoff wird im Repo nur als „Soll (Kollege)" sichtbar gemacht, nicht ausgearbeitet; Koordinationsbedarf beim Verbundprojekt (offener Punkt in `lehrplan/3HWII/README.md`).

## 2026-07-26: Zeitmodell 13 echte UE + 2 PLF-DS pro Semester
- **Choice**: Georgs Anteil = 1 Doppelstunde/Woche; Semesterplan = 13 echte Unterrichtseinheiten + 2 reservierte PLF-Doppelstunden; keine Einstiegstest-Reserve (Diagnostik in UE 1 integriert); 2 PLFs pro Semester.
- **Reason**: PMM-Modell (bewährt in GRG-PMM): 18 Schulwochen → ~15 DS netto.
- **Considered**: ~12 thematische Doppelstunden ohne explizite Reserve (altes jg3-Modell); 1 PLF + Einstiegstest.
- **Tradeoff**: Weniger thematische UE als das naive 18-Wochen-Maximum; Ausfälle sind einkalkuliert.

## 2026-09-07: Lehrplan im Skill-Standard-Layout unter `lehrplan/`
- **Choice**: Alle Lehrplan- und Planungsartefakte zusammen im Root-Ordner `lehrplan/` (wie im lehrplan-Skill): `LEHRPLAN.md` (dreischichtig), `RIS.md`, `METADATA.md`, `HWII_*.pdf`, `jg2/jg4/jg5-einheiten.md`, `kompetenzmodule/`, `3HWII/` (mit Klassenextrakt `3HWII.lehrplan.md`). Repo-`GLOSSAR.md` angelegt.
- **Reason**: Konformität mit dem lehrplan-Skill (Gegenstand identifizieren, Novellen-Check, Extraktion) ohne Pfad-Sonderfall; ein Ort für Rechtsquelle + Didaktik + Umsetzung.
- **Considered**: Alte Verteilung beibehalten (docs/lehrplan = Quelle, Root = Umsetzung); `lehrplan/` nur für Rechtsquelle.
- **Tradeoff**: Repo-Root hat einen neuen Top-Ordner; ADR „Planungs-Ablage PMM-Stil im Root" (2026-07-26) supersediert → HISTORY.md. ARCHIV/ bleibt außerhalb.

## 2026-07-26: Lehrplan-Doku dreischichtig
- **Choice**: `lehrplan/LEHRPLAN.md` = ① getreuer RIS-Extrakt (verbindlich) + ② Schuladaption (`HWII_SWP.pdf`) + ③ Didaktik/Stack; Abweichungen in `lehrplan/RIS.md` tabelliert.
- **Reason**: Der bisherige Extrakt folgte ungekennzeichnet der Schuladaption, die vom offiziellen Text abweicht (Web ab Jg I, StruktProg bis KM4).
- **Considered**: Nur Schuladaption als alleinige Wahrheit.
- **Tradeoff**: Längeres Dokument; Abdeckungstabellen beziehen sich auf ② mit Rückverweis auf ①.

## 2026-07-26: jg3-einheiten.md nach Migration gelöscht
- **Choice**: Inhalte verlustfrei verteilt (Einheiten → `lehrplan/3HWII/semesterplan-*.md`, INFI-Verbund → `lehrplan/3HWII/README.md`, Abdeckung → `lehrplan/kompetenzmodule/km5.md`/`km6.md`, Jg-IV-Ausblick → km7/km8-Gerüste), dann Datei gelöscht.
- **Reason**: Doppelte Wahrheit vermeiden; 13-UE-Format ersetzt das 12-Einheiten-Format.
- **Considered**: jg3 als Verweis-Stub behalten.
- **Tradeoff**: Historischer Plan nur noch in der Git-History.

## 2026-07-26: UML-Aufteilung Georg/Kollege
- **Choice**: UML-**Klassendiagramm** unterrichtet Georg (untrennbar von OOP); andere UML-Diagrammtypen (Workflows, Flussdiagramme) der Kollege.
- **Reason**: Georg will das Klassendiagramm explizit unterrichten; Rest gehört fachlich zu PRE/Modellierung.
- **Considered**: Ganz bei Georg; ganz beim Kollegen.

## 2026-07-26: INFI-Verbund beibehalten, PM dem Kollegen
- **Choice**: Gemeinsames Abschlussprojekt mit INFI („eine App, zwei Noten") bleibt; PM-Rahmung (Rollen, Issues, PM-Dokumente) kommt vom PRE-Kollegen.
- **Reason**: Verbund ist didaktischer Kern (Repository-Brücke, TPH/O-R-Mapping); PM ist Lehrstoff des Kollegen.
- **Considered**: Verbund ohne PM-Rahmen; Verbund streichen.
- **Tradeoff**: Koordination mit Kollegen erforderlich (TBD in `lehrplan/3HWII/README.md`).

## 2026-07-26: Spiegel-Session für GRG-INFI vorgesehen
- **Choice**: Dieselbe Lehrplan-Arbeit wird in `../GRG-INFI` in einer eigenen Session (aus dem INFI-Repo heraus) durchgeführt; Auftrag + RIS-Befund liegen fertig in `GRG-INFI/docs/ai/HANDOFF.md`.
- **Reason**: INFI-Repo hat eigene AGENTS.md-Konventionen; RIS-Recherche (gleiche Anlage 1.24) muss nicht wiederholt werden.
- **Considered**: Sofort in derselben Session von GRG-SWP aus.
- **Tradeoff**: Zwei Sessions nötig.

## 2026-09-14: Domänen-Strategie OO-Fundament (5 Domänen statt Bruch)
- **Choice**: `Bruch` als OO-Träger verworfen (zu dünn: 2 Felder, kein Hierarchie-Potenzial). Fünf Domänen, die jeweils den vollen OO-Bogen tragen (getter/setter → Interfaces → Vererbung → Polymorphismus → abstract class → eigene Fehlerklassen): **Konto** (Unterricht, UE 1 ff.), **Tier** (HÜ 1), **Fahrzeug** (HÜ 2), **Produkt** (HÜ 3), **Person** (Test/PLF 1). Anti-Copy: Unterricht ≠ jede HÜ ≠ Test.
- **Reason**: Kapselung/Invarianten/Polymorphie brauchen Substanz; reale is-a-Hierarchien (Girokonto *ist ein* Konto). Nebenwirkung: Tierpension/Shop/Schulverwaltung sind 3 der 5 Verbund-Kandidaten → informierte Abstimmung im Dezember. `Medium` (Bibliothek) bleibt frei (Verbund-Vorgriff UE 6/12).
- **Considered**: Bruch als Unterrichtsträger behalten (Kaskade vermeiden); Medium als Unterrichtsdomäne (spoilert UE 6/12); Domänen-Varianten pro Schülergruppe.
- **Tradeoff**: UE 4–10-HÜ-Spalten im Klassenplan sind noch Bruch-basiert → Rework offen (HANDOFF). Unterricht wechselt UE 1 von Bruch (10'-Brücke) auf Konto.

## 2026-09-14: Klassenspezifische Konkretisierung im Klassenordner
- **Choice**: Das generische Unterrichts-Gerüst bleibt unter `unterricht/HWII-SWP/` und wird für Klassen-Abweichungen **nicht** angefasst. Die laufende Klasse SJ 2026/27 erhält den eigenen Ordner `3ahwii/` mit Hub (`README.md`), Klassen-Semesterplan (`semesterplan-ws.md`, Vollkopie des Gerüsts) und UE-Ordnern; Abweichungen (z. B. verschobene UE, zusätzliche Übungen) werden **nur hier** gepflegt.
- **Reason**: Trennung von eruiertem, klassen-/jahrgangsübergreifendem Plan (Gerüst) und dem tatsächlich gehaltenen Plan der Klasse; verhindert, dass Einzelklassen-Änderungen das Gerüst verändern.
- **Considered**: Klassen-Änderungen direkt im Gerüst `unterricht/HWII-SWP/`; nur ein Delta-Dokument statt Vollkopie.
- **Tradeoff**: Zweite Plan-Datei pro Klasse (Duplikat), bewusst als lebende Klassenfassung; das Gerüst bleibt Referenz.

## 2026-10-05: Prepared Lessons unter `unterricht/`, teach-Workspace aufgelöst
- **Choice**: Kohortenagnostisches Schülermaterial liegt flach in `unterricht/<PREFIX>-<NN>-<slug>/` (create-lesson-Skill): `lesson.html` ist **Lektion und Präsentation** (beamer-taugliche Einzel-HTML), plus `hausaufgabe.md` + Tages-README-Vorlage. `3ahwii/teach/` wird entfernt; die UE-READMEs verweisen auf die Prepared Lessons. OO-Fachbegriffe im Root-`GLOSSAR.md`; kein lauffähiger Code unter `unterricht/`.
- **Reason**: Eine Lesson gehört zum Thema/KM, nicht zur Kohorte; GitHub Pages deployt ohnehin nur `unterricht/`. Die Doppelstruktur (teach-Workspace + UE-Ordner + eigene Assets/Reference) entfällt.
- **Considered**: teach-Workspace behalten (kohortengebunden); Lessons direkt in den UE-Ordnern.
- **Tradeoff**: UE-Ordner sind reine Übernahme-/Starter-Ablage; die Quelle liegt in `unterricht/`. Supersedet ADR 2026-09-14 „Teach-Workspace im Klassenordner" (→ HISTORY).
