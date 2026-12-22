/* =========================================================================
   GRG-SWP — Lesson-Manifest (Single Source of Truth für die Navigation, #16;
   Muster übernommen aus GRG-PMM assets/lessons.js, #65).

   Enthält alle Lessons der Lernplattform, gruppiert wie die Landing Page.
   Felder je Lesson:
     path  — Pfad unterhalb des Repo-Roots. Bewusst **genau ein Pfad pro
             Zeile** in doppelten Anführungszeichen: Prüfskripte extrahieren
             die Pfade per grep und prüfen Existenz + Gegenprobe (jede Lesson
             im Manifest, jeder Manifest-Pfad existiert).
     title — Titel der Lesson (so wie im bisherigen Navigator).
     blurb — Ein-Zeiler „Worum geht's“ (Klartext; die Landing Page setzt
             textContent, HTML-Markup würde wörtlich erscheinen).
     group — Kennung aus window.SITE.lessonGroups (Reihenfolge dort = Anzeige).

   Wird von assets/loader.js VOR assets/nav.js geladen (Daten vor Logik).
   Die Root-index.html rendert ihre Liste aus diesem Manifest; die Sidebar
   in assets/nav.js markiert die aktuelle Lesson per exaktem Pfadvergleich.
   ========================================================================= */
window.SITE = window.SITE || {};

window.SITE.lessonGroups = [
  { id: "km5", label: "Jg III · KM5 — OOP-Fundament" },
  { id: "km6", label: "Jg III · KM6 — Architektur & GUI" },
  { id: "sa", label: "Jg III · SA — Security Awareness" }
];

window.SITE.lessons = [
  { path: "unterricht/KM5-01-klasse-instanz-zustand/lesson.html", title: "Klasse, Instanz, Zustand", blurb: "der Bauplan, die Objekte und ihr Zustand; equals() gegen ===.", group: "km5" },
  { path: "unterricht/KM5-02-kapselung-invarianten/lesson.html", title: "Kapselung & Invarianten", blurb: "Sichtbarkeiten, geprüfte Türen und Fail-Fast gegen ungültigen Zustand.", group: "km5" },
  { path: "unterricht/KM5-03-interfaces-vertraege/lesson.html", title: "Interfaces als Vertrag", blurb: "„was, nicht wie“: mehrere Verträge pro Klasse, structural typing.", group: "km5" },
  { path: "unterricht/KM6-06-schichtentrennung-applikation/lesson.html", title: "Schichtentrennung in einer Applikation", blurb: "Datenbank-Layer, Service, Controller, Endpoints, View und die Regel „Abhängigkeiten zeigen nach innen“.", group: "km6" },
  { path: "unterricht/SA-01-security-awareness/lesson.html", title: "Fünf Hacks, ein Muster", blurb: "Supply-Chain-Angriffe verstehen: CDN-Skript & SRI, gesponserte Anzeige & curl | bash, „Testprogramm“ & Ausführungsrechte, Deploy-Token & 4-Augen-Prinzip, Hardware-Wallet, Zertifikate & Entropie.", group: "sa" }
];
