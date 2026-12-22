# Knowledge-Check: OOP-Fundament — Klassen, Kapselung und Interfaces

**Klasse:** 3ahwii · **Fach:** SWP
**Datum:** 22. Dezember 2026 · **Zeit:** 30 Minuten · **Punkte:** 90

## Hinweise

- Bei jeder Aussage steht eine leere Klammer `[ ]`. Ersetze sie durch `[x]`,
  wenn die Aussage zutrifft. Lass sie leer, wenn sie nicht zutrifft.
- Hältst du eine Aussage für mehrdeutig, schreibe `[-]` und begründe das in
  einem Satz unter der Frage. Eine so markierte Aussage zählt 0 Punkte.
- Pro Frage können mehrere Aussagen zutreffen. Für jede richtig behandelte
  Aussage gibt es 1 Punkt (zutreffend angekreuzt bzw. nicht zutreffend leer
  gelassen), für jede falsch behandelte Aussage 1 Punkt Abzug (zutreffend
  leer gelassen bzw. nicht zutreffend angekreuzt). Pro Frage sind mindestens
  0 und höchstens 4 Punkte möglich. Raten zahlt sich also nicht aus.
- Alle Pfadangaben sind relativ zum Wurzelverzeichnis eures geklonten SWP-Repositories; dort dürft ihr im Code und in den Lessons nachschauen.
- Erlaubte Hilfsmittel: das geklonte SWP-Repository (Code und Lessons), sonst keine.

---

## Teil A — Multiple Choice (15 Fragen × 4 Punkte = 60 Punkte)

### 1. Klasse, Instanz und Zustand

Welche Aussagen über Klasse, Instanz und Zustand sind richtig?

**Code im Repo:** `3ahwii/2026-09-15__oo-repetition/konto.ts`, `3ahwii/2026-09-15__oo-repetition/konto_test.ts` — Lesson: `unterricht/KM5-01-klasse-instanz-zustand/lesson.html`.

[ ] Eine Klasse ist ein zur Laufzeit erzeugtes Objekt; jedes `new` legt eine eigene Klasse an.
[ ] `new Konto(...)` erzeugt eine neue Instanz; jede Instanz trägt ihren eigenen Zustand in den Feldern.
[ ] Eine Methode wie `einzahlen()` ändert nur die Feldwerte der Instanz, auf der sie aufgerufen wird (`this`), nicht den Bauplan oder andere Instanzen.
[ ] Zustand ist eine Eigenschaft der Klasse; deshalb haben alle `Konto`-Instanzen immer denselben `kontostand`.

### 2. Identität (`===`) und `equals()`

Welche Aussagen über Referenzen, Identität und `equals()` sind richtig?

**Code im Repo:** `3ahwii/2026-09-15__oo-repetition/konto.ts`, `3ahwii/2026-09-15__oo-repetition/konto_test.ts`, `3ahwii/2026-10-06/main.ts` — Lesson: `unterricht/KM5-01-klasse-instanz-zustand/lesson.html`.

[ ] `===` vergleicht, ob zwei Variablen auf dasselbe Objekt im Speicher zeigen.
[ ] `new Konto("AT1", 500) === new Konto("AT1", 500)` ist `true`, weil IBAN und Kontostand übereinstimmen.
[ ] `const c = a;` legt eine zweite Variable auf dasselbe Objekt: `c === a` ist `true`, und eine Einzahlung über `a` ist über `c` sichtbar.
[ ] `Konto.equals()` vergleicht die IBAN; zwei verschiedene Objekte mit derselben IBAN gelten dadurch als gleich.

### 3. Sichtbarkeit und Schutz von Feldern

Welche Aussage über Sichtbarkeit und Schutz von Feldern in TypeScript ist richtig?

**Code im Repo:** `3ahwii/2026-09-22__kapselung/konto.ts` — Lesson: `unterricht/KM5-02-kapselung-invarianten/lesson.html`.

[ ] `private` in TypeScript sperrt ein Feld auch zur Laufzeit in JavaScript vollständig ab.
[ ] Ein `readonly`-Feld darf nach dem Konstruktor beliebig neu zugewiesen werden.
[ ] `readonly` verbietet die Neuzuweisung nach dem Konstruktor; im Konstruktor darf das Feld gesetzt werden.
[ ] `private` und `#feld` sind identisch: beide sind reine Kompilierzeit-Prüfungen ohne Wirkung zur Laufzeit.

### 4. Kapselung: Sichtbarkeit und kontrollierte Türen

Warum ist die Konto-Klasse im Unterricht so aufgebaut?

**Code im Repo:** `3ahwii/2026-09-22__kapselung/konto.ts`, `3ahwii/2026-09-22__kapselung/konto_test.ts` — Lesson: `unterricht/KM5-02-kapselung-invarianten/lesson.html`.

[ ] Der Kontostand ist `private` und von außen nur über den getter `saldo` lesbar.
[ ] Für den Kontostand gibt es bewusst keinen setter; Änderungen laufen über geprüfte Methoden wie `einzahlen()` und `abheben()`.
[ ] Ein öffentlicher setter für den Kontostand ist die empfohlene Lösung, weil er alle Prüfungen an einer Stelle bündelt.
[ ] Ein getter darf den Zustand verändern, zum Beispiel beim Lesen des Saldos automatisch Zinsen buchen.

### 5. Invarianten und Fail-Fast

Welche Aussagen über Invarianten und Fail-Fast sind richtig?

**Code im Repo:** `3ahwii/2026-09-22__kapselung/konto.ts`, `3ahwii/2026-09-22__kapselung/konto_test.ts` — Lesson: `unterricht/KM5-02-kapselung-invarianten/lesson.html`.

[ ] Eine Invariante muss nur einmal im Konstruktor geprüft werden; die Methoden danach müssen den Zustand nicht mehr prüfen.
[ ] Fail-Fast heißt: Ein unmöglicher Aufruf bricht sofort mit `throw` ab, statt einen ungültigen Zustand weiterleben zu lassen.
[ ] `abheben(betrag)` prüft vor der Änderung, dass der Betrag positiv und durch den Kontostand gedeckt ist.
[ ] Wirft der Konstruktor bei einem ungültigen Wert, wird kein gültiges Objekt zurückgegeben; ein halb-fertiges Objekt bleibt nicht nutzbar zurück.

### 6. Grenzfälle am Konto

Welche Aussage beschreibt das Verhalten der Konto-Klasse korrekt?

**Code im Repo:** `3ahwii/2026-09-22__kapselung/konto.ts`, `3ahwii/2026-09-22__kapselung/konto_test.ts`.

[ ] `new Konto("AT1", 0)` wirft einen Fehler, weil der Startbetrag negativ sein muss.
[ ] `k.abheben(500)` ist bei einem Saldo von 500 € erlaubt; danach ist `k.saldo` gleich 0.
[ ] `k.einzahlen(0)` ist erlaubt, weil 0 weder negativ noch positiv ist.
[ ] Nach `k.abheben(500)` bei 500 € darf man noch 1 € abheben; der Saldo darf kurzzeitig negativ werden.

### 7. Fahrzeug: Invarianten der Hausübung

In der Hausübung `Fahrzeug` mussten Invarianten fail-fast gesichert werden. Welche Aussagen stimmen?

**Code im Repo:** `3ahwii/2026-09-22__kapselung/fahrzeug.ts`, `3ahwii/2026-09-22__kapselung/fahrzeug_test.ts`.

[ ] `new Fahrzeug("Steyr", -1, 180)` wirft einen `Error`, weil der `kmStand` nicht negativ sein darf.
[ ] `setGeschwindigkeit(180)` wirft bei `maxGeschwindigkeit = 180`, weil der Grenzwert selbst nicht erreicht werden darf.
[ ] `fahre(2)` bei 100 km/h erhöht den `kmStand` um 200 km.
[ ] Ein neues Fahrzeug fährt sofort mit `maxGeschwindigkeit`, bis `setGeschwindigkeit(0)` aufgerufen wird.

### 8. Interface als Vertrag

Welche Aussagen über Interfaces in TypeScript sind richtig?

**Code im Repo:** `3ahwii/2026-09-29__interfaces/konto.ts`, `3ahwii/2026-09-29__interfaces/produkt.ts` — Lesson: `unterricht/KM5-03-interfaces-vertraege/lesson.html`.

[ ] Ein `interface` beschreibt, welche Mitglieder ein Typ haben muss — also das „Was“, nicht das „Wie“.
[ ] Eine Klasse unterschreibt mit `implements`; vergisst sie eine geforderte Methode, meldet TypeScript den Fehler beim Kompilieren.
[ ] Eine Klasse erbt mit `extends` von einem Interface; `implements` ist nur für abstrakte Klassen gedacht.
[ ] Interfaces sind reine Typ-Information und existieren zur Laufzeit nicht; `instanceof` gegen ein Interface ist deshalb kein sinnvoller Test.

### 9. Interface-Mitglieder und `interface` vs. `type`

Welche Aussage über Interface-Mitglieder und `interface` ist richtig?

**Code im Repo:** `3ahwii/2026-09-29__interfaces/konto.ts`, `3ahwii/2026-09-29__interfaces/produkt.ts` — Lesson: `unterricht/KM5-03-interfaces-vertraege/lesson.html`.

[ ] `rabatt?: number` bedeutet, dass die Eigenschaft verboten ist und nur in Tests vorkommen darf.
[ ] `readonly` in einem Interface erlaubt der erfüllenden Klasse, die Eigenschaft nach dem Erstellen beliebig neu zuzuweisen.
[ ] Jede Objekt-Form muss als `type` geschrieben werden; `interface` eignet sich nur für Klassen mit `implements`.
[ ] `rabatt?: number` macht die Eigenschaft optional; fehlt sie, ist ihr Wert `undefined`.

### 10. Structural typing

Welche Aussagen über structural typing in TypeScript sind richtig?

**Code im Repo:** `3ahwii/2026-09-29__interfaces/konto.ts`, `3ahwii/2026-09-29__interfaces/konto_test.ts`, `3ahwii/2026-09-29__interfaces/produkt.ts`, `3ahwii/2026-09-29__interfaces/produkt_test.ts`.

[ ] TypeScript prüft die Form eines Wertes — ob die geforderten Mitglieder vorhanden sind — und nicht seine Abstammung von einer bestimmten Klasse.
[ ] `const v: Verzinsbar = { jahresZins: () => 0.01 };` ist verboten, weil `implements Verzinsbar` fehlt.
[ ] `akzeptiereVersendbar({ versandkosten: () => 0 })` kompiliert, weil das Objekt-Literal die Form von `Versendbar` erfüllt.
[ ] Structural typing gilt nur für Klassen mit `extends`; Objekt-Literale sind davon ausgenommen.

### 11. `Comparable<T>` und `groesstes()`

Welche Aussagen über den Vertrag `Comparable<T>` und die Funktion `groesstes()` sind richtig?

**Code im Repo:** `3ahwii/2026-09-29__interfaces/konto.ts`, `3ahwii/2026-09-29__interfaces/konto_test.ts`.

[ ] `compareTo(other)` liefert `< 0`, wenn das eigene Objekt kleiner ist, `0` bei Gleichheit und `> 0`, wenn es größer ist.
[ ] Der Vertrag legt die Bedeutung von `< 0`, `0`, `> 0` fest, aber nicht, nach welchem Feld verglichen wird — `Sparkonto` vergleicht etwa nach Kontostand.
[ ] `groesstes<T extends Comparable<T>>(liste: T[])` darf `compareTo()` nur aufrufen, weil `extends` hier den Vertrag als Bedingung an `T` verlangt.
[ ] `groesstes([])` wirft immer einen Fehler, weil eine leere Liste kein größtes Element hat.

### 12. Mehrere Interfaces und ihre Umsetzung

Welche Aussage über mehrere Interfaces und ihre Umsetzung ist richtig?

**Code im Repo:** `3ahwii/2026-09-29__interfaces/produkt.ts`, `3ahwii/2026-09-29__interfaces/konto.ts`.

[ ] Eine Klasse darf nur ein Interface implementieren; `Sparkonto` kann deshalb entweder `Comparable` oder `Verzinsbar` erfüllen, aber nicht beide.
[ ] `Produkt` implementiert zwei Verträge gleichzeitig (`Comparable<Produkt>` und `Versendbar`) und muss daher `compareTo()` und `versandkosten()` anbieten.
[ ] `Verzinsbar` verlangt, dass eine Klasse einen gemeinsamen Kontostand von einer Basisklasse erbt.
[ ] Wenn eine Klasse ein Interface implementiert, darf sie die Methodensignatur frei abwandeln, solange der Name gleich bleibt.

### 13. Tests mit `deno test`

Welche Aussagen über die Tests im Deno-Projekt sind richtig?

**Code im Repo:** `3ahwii/2026-09-22__kapselung/konto_test.ts`, `3ahwii/2026-09-22__kapselung/fahrzeug.ts`, `3ahwii/2026-09-22__kapselung/fahrzeug_test.ts`.

[ ] `deno test` führt die Tests nur aus, wenn vorher `deno run main.ts` gestartet wurde.
[ ] `assertThrows(() => new Konto("AT1", -1), Error, "negativ")` prüft, dass die Funktion wirft, der Fehlertyp `Error` ist und die Meldung „negativ“ enthält.
[ ] `assertThrows` testet nur den Erfolgsfall; eine Verletzung beweist man mit `assertEquals` auf einen gültigen Wert.
[ ] Die HÜ-Starter sind absichtlich rot (`deno test` schlägt fehl) und sollen durch die Umsetzung grün gemacht werden.

### 14. Bruch: Kürzen und gemischte Schreibweise

Welche Aussagen über die `Bruch`-Klasse aus der ersten UE sind richtig?

**Code im Repo:** `3ahwii/2026-09-08__intro/bruch.ts`, `3ahwii/2026-09-08__intro/bruch_test.ts`, `3ahwii/2026-09-08__intro/README.md`.

[ ] Brüche werden immer gekürzt gespeichert; der größte gemeinsame Teiler (`ggt`, Euklid) liefert die Kürzung.
[ ] `new Bruch(1, 0)` ist erlaubt und liefert den Bruch `1/0`.
[ ] `toString()` liefert auch gemischte Formen: `25/8` wird als `3 1/8` dargestellt, `8/2` als `4`.
[ ] `new Bruch(3, 6).toString()` ergibt `1/2`, weil der Bruch gekürzt gespeichert wird.

### 15. Produkt und Versandkosten

Welche Aussage über `Produkt` und die Versandkosten-Hausübung ist richtig?

**Code im Repo:** `3ahwii/2026-09-29__interfaces/produkt.ts`, `3ahwii/2026-09-29__interfaces/produkt_test.ts`.

[ ] `versandkosten()` liefert immer 400 Cent, unabhängig vom Gewicht des Produkts.
[ ] `versandkosten()` berechnet `200 * gewichtKg` Cent; die Grundgebühr von 400 Cent kommt erst ab 1 kg dazu.
[ ] `versandkosten()` liefert 400 Cent Grundgebühr plus 200 Cent je Kilogramm: 0 kg ergeben 400 Cent, 6 kg ergeben 1600 Cent.
[ ] `versandkosten()` gibt Euro zurück, `preisCent` dagegen Cent.

---

## Teil B — Freitext (2 Fragen × 15 Punkte = 30 Punkte)

### 16. Kapselung und Invarianten: eigener Entwurf

Du entwirfst für ein kleines Spiel die Klasse `Spielstand`. Die Klasse hat einen `readonly`-Namen und einen Punktestand, der nie negativ werden darf; ein Abzug soll den Spielstand nur ändern, wenn der neue Wert nicht negativ ist.

**Beispiel im Repo:** `3ahwii/2026-09-22__kapselung/konto.ts`, `3ahwii/2026-09-22__kapselung/konto_test.ts` — Lesson: `unterricht/KM5-02-kapselung-invarianten/lesson.html`.

Beschreibe deinen Entwurf: Welche Sichtbarkeiten und Zugriffswege wählst du für Name und Punktestand, wo und wie sicherst du die Invariante ab, und warum ist Fail-Fast hier besser als eine späte Prüfung? Gib außerdem einen kurzen Deno-Test an, der beweist, dass eine Verletzung der Invariante abgelehnt wird.

---
---
---
---
---

### 17. Vertrag `Bewertbar`: Interface und structural typing

Für eine Lern-App brauchst du einen Vertrag `Bewertbar`: Jedes bewertbare Element hat einen `readonly`-Titel (`titel: string`) und eine Methode `punkte(): number`. Zwei Klassen `Buch` und `Film` sollen den Vertrag unterschiedlich umsetzen. Außerdem soll eine Funktion `bestes(liste)` nur den Vertrag kennen und das Element mit den meisten Punkten zurückgeben.

**Beispiel im Repo:** `3ahwii/2026-09-29__interfaces/konto.ts`, `3ahwii/2026-09-29__interfaces/produkt.ts` — Lesson: `unterricht/KM5-03-interfaces-vertraege/lesson.html`.

Beschreibe die Umsetzung: Wie lautet die Interface-Deklaration, was bedeutet `implements Bewertbar` für `Buch` und `Film`, und warum funktioniert dieselbe Funktion mit beiden Klassen? Erkläre auch, warum TypeScript ein Objekt-Literal ohne `implements` akzeptiert, wenn es die geforderte Form hat, und was passiert, wenn eine Klasse eine geforderte Methode vergisst.

---
---
---
---
---
---
---
---
---

Gutes Gelingen!
