# Anleitung: Einen eigenen Node-Server bauen

In dieser Anleitung baust du Schritt für Schritt einen kleinen Webserver mit
**Node.js** und **Express**. Am Ende kann dein Server:

1. eine fertige HTML-Seite ausliefern,
2. einen Wert aus der URL lesen und eine passende Seite bauen,
3. diesen Wert in einer Textdatei auf dem Server speichern.

Alle drei Beispiele liegen fertig in diesem Ordner:

| Datei | Beispiel |
| --- | --- |
| `1_statische_seite.js` | Minimaler Server, liefert nur `public/index.html` aus |
| `2_url_parameter.js` | Liest `?name=...` aus der URL und antwortet mit einer Seite |
| `3_in_datei_speichern.js` | Speichert `?text=...` in `notizen.txt` |
| `public/index.html` | Die Startseite mit Formularen zum Ausprobieren |

---

## 0. Was ist ein Server?

Bisher haben wir HTML-Dateien direkt im Browser geöffnet. Jetzt schalten wir
ein Programm dazwischen: den **Server**.

```
  Browser (Client)                         Node-Server
  ────────────────                         ───────────
  "Gib mir /hallo?name=Mia"   ── Request ──►  liest name = "Mia"
                                              baut eine Seite
  zeigt "Hallo Mia!" an      ◄── Response ──  schickt HTML zurück
```

| Begriff | Bedeutung |
| --- | --- |
| **Client** | Das Programm, das fragt – meist der Browser |
| **Server** | Das Programm, das antwortet – hier unser Node-Programm |
| **Request** | Die Anfrage vom Browser (welche Adresse, welche Werte) |
| **Response** | Die Antwort vom Server (z. B. eine HTML-Seite) |
| **localhost** | „Dieser Rechner“ – Browser und Server laufen auf demselben Computer |
| **Port** | Die „Türnummer“ des Servers, hier `8080` |
| **Route** | Der Pfad in der Adresse, z. B. `/hallo` |
| **Node.js** | Damit läuft JavaScript außerhalb des Browsers, also auf dem Computer |
| **Express** | Eine Bibliothek für Node, die das Bauen von Servern einfach macht |

---

## 1. Vorbereitung (einmalig)

### Node.js installieren

Lade Node.js von https://nodejs.org herunter (Version „LTS“) und installiere es.
Prüfe danach im Terminal, ob es geklappt hat:

```bash
node -v
```

Es sollte eine Versionsnummer erscheinen, z. B. `v22.11.0`.

### Projektordner anlegen

```bash
mkdir mein-server
```
```bash
cd mein-server
```

### Projekt einrichten

```bash
npm init -y
```

Das legt die Datei `package.json` an – den „Steckbrief“ deines Projekts.
Öffne sie und füge diese Zeile hinzu, damit wir `import` benutzen können:

```json
"type": "module",
```

### Express installieren

```bash
npm install express
```

Jetzt gibt es einen Ordner `node_modules` (dort liegt Express) und in der
`package.json` steht Express unter `dependencies`.

> 💡 Den Ordner `node_modules` gibt man nicht weiter. Wer das Projekt bekommt,
> tippt einfach `npm install` und alles wird neu geladen.

---

## 2. Beispiel 1: Ein minimaler Server mit einer statischen Seite

**Ziel:** Der Server liefert eine fertige HTML-Datei aus.

### Ordnerstruktur

```
mein-server/
├── package.json
├── 1_statische_seite.js
└── public/
    └── index.html
```

### `public/index.html`

Eine ganz normale HTML-Seite, zum Beispiel:

```html
<!DOCTYPE html>
<html lang="de">
<head><meta charset="UTF-8"><title>Mein Server</title></head>
<body>
  <h1>Hallo vom Server! 🚀</h1>
</body>
</html>
```

### `1_statische_seite.js`

```js
import express from "express";

const app = express(); // unsere Server-App
const PORT = 8080;     // die "Türnummer"

// Alles im Ordner "public" darf der Browser abrufen.
// Bei "/" wird automatisch public/index.html geschickt.
app.use(express.static("public"));

// Server starten und auf Anfragen warten
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
```

### Starten

```bash
node 1_statische_seite.js
```

Öffne im Browser **http://localhost:8080** – du siehst deine Seite.
Beenden kannst du den Server im Terminal mit **Strg + C**.

### Was passiert hier?

| Zeile | Erklärung |
| --- | --- |
| `import express from "express"` | Holt die Express-Bibliothek ins Programm |
| `const app = express()` | Erstellt die Server-App |
| `app.use(express.static("public"))` | Alle Dateien aus `public` (HTML, CSS, Bilder, JS) werden ausgeliefert |
| `app.listen(PORT, ...)` | Startet den Server; die Funktion läuft, sobald er bereit ist |

> 💡 Auch p5.js-Sketches kannst du so ausliefern: einfach `index.html`,
> `sketch.js` usw. in den Ordner `public` legen.

---

## 3. Beispiel 2: Einen Wert in der URL mitschicken

**Ziel:** Wir rufen `http://localhost:8080/hallo?name=Mia` auf und der Server
antwortet mit einer Seite, auf der „Hallo Mia!“ steht.

### Aufbau einer URL

```
http://localhost:8080/hallo?name=Mia&farbe=rot
└─────────┬─────────┘└─┬──┘└──────────┬───────┘
     Server + Port    Route     Parameter (nach dem "?",
                                mehrere mit "&" verbunden)
```

### `2_url_parameter.js`

```js
import express from "express";

const app = express();
const PORT = 8080;

app.use(express.static("public"));

// NEU: eine eigene Route "/hallo"
// req = Request  (die Anfrage vom Browser)
// res = Response (unsere Antwort an den Browser)
app.get("/hallo", (req, res) => {
  // Alles nach dem "?" steckt in req.query
  const name = req.query.name || "Unbekannte*r";

  console.log("Anfrage für /hallo mit name =", name);

  // Eine HTML-Seite zurückschicken, in die der Name eingesetzt wird
  res.send(`
    <h1>Hallo ${name}! 👋</h1>
    <p>Diese Seite hat der Server gerade für dich gebaut.</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
```

### Starten und ausprobieren

Läuft noch der Server aus Beispiel 1? Erst mit **Strg + C** beenden, dann:

```bash
node 2_url_parameter.js
```

- http://localhost:8080/hallo?name=Mia
- http://localhost:8080/hallo?name=Weihnachtsmann
- http://localhost:8080/hallo (ohne Namen → „Unbekannte*r“)

### Was ist neu?

| Code | Erklärung |
| --- | --- |
| `app.get("/hallo", ...)` | Wenn jemand die Adresse `/hallo` aufruft, wird diese Funktion ausgeführt |
| `req.query.name` | Der Wert hinter `?name=` aus der URL |
| `res.send(...)` | Schickt Text oder HTML als Antwort an den Browser |
| `` `Hallo ${name}` `` | Template-String: `${...}` setzt eine Variable in den Text ein |

### Mit einem Formular

Ein HTML-Formular mit `method="get"` baut die URL automatisch zusammen.
Das `name`-Attribut des Eingabefelds wird zum Parameternamen:

```html
<form action="/hallo" method="get">
  <input name="name" placeholder="Dein Name">
  <button>Abschicken</button>
</form>
```

Tippt man „Mia“ ein und klickt, öffnet der Browser `/hallo?name=Mia`.

---

## 4. Beispiel 3: Den Wert in einer Textdatei speichern

**Ziel:** `http://localhost:8080/speichern?text=Kekse backen` hängt
„Kekse backen“ als neue Zeile an die Datei `notizen.txt` auf dem Server an.

### `3_in_datei_speichern.js`

```js
import express from "express";
import fs from "fs"; // NEU: "file system" – Dateien lesen und schreiben

const app = express();
const PORT = 8080;
const DATEI = "notizen.txt";

app.use(express.static("public"));

app.get("/speichern", (req, res) => {
  const text = req.query.text || "(leer)";

  // 1. Text als neue Zeile ans Ende der Datei hängen.
  //    Gibt es die Datei noch nicht, wird sie angelegt.
  fs.appendFileSync(DATEI, text + "\n");
  console.log("Gespeichert:", text);

  // 2. Die ganze Datei wieder einlesen ...
  const inhalt = fs.readFileSync(DATEI, "utf8");

  // 3. ... und als Seite zurückschicken.
  res.send(`
    <h1>✅ „${text}“ wurde gespeichert</h1>
    <h2>Inhalt von ${DATEI}:</h2>
    <pre>${inhalt}</pre>
  `);
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
```

(Die fertige Datei im Ordner enthält zusätzlich noch die Route `/hallo`
aus Beispiel 2.)

### Starten und ausprobieren

```bash
node 3_in_datei_speichern.js
```

- http://localhost:8080/speichern?text=Kekse backen
- http://localhost:8080/speichern?text=Geschenke einpacken

Schau danach in den Projektordner: Dort liegt jetzt die Datei `notizen.txt`
mit allen gespeicherten Zeilen. Sie bleibt erhalten, auch wenn du den Server
neu startest.

### Was ist neu?

| Code | Erklärung |
| --- | --- |
| `import fs from "fs"` | Das eingebaute Node-Modul für Dateien (kein `npm install` nötig) |
| `fs.appendFileSync(datei, text)` | Hängt Text **ans Ende** der Datei an (legt sie bei Bedarf an) |
| `fs.writeFileSync(datei, text)` | Zum Vergleich: **überschreibt** die ganze Datei |
| `fs.readFileSync(datei, "utf8")` | Liest die ganze Datei als Text ein |
| `"\n"` | Zeilenumbruch – jeder Eintrag landet in einer eigenen Zeile |

> 💡 Das ist der große Unterschied zum Browser: JavaScript im Browser darf
> keine Dateien auf dem Computer schreiben. Der Server darf das – und alle
> Besucher*innen schreiben in **dieselbe** Datei.

---

## 5. Häufige Fehler

| Meldung / Problem | Lösung |
| --- | --- |
| `Error: listen EADDRINUSE: address already in use :::8080` | Auf dem Port läuft schon ein Server. Den alten mit **Strg + C** beenden oder einen anderen Port nehmen. |
| `Cannot find package 'express'` | `npm install` im Projektordner vergessen. |
| `Cannot use import statement outside a module` | In der `package.json` fehlt `"type": "module"`. |
| `Cannot GET /hallo` | Die Route gibt es in der laufenden Datei nicht – läuft das richtige Beispiel? |
| Änderung im Code wirkt nicht | Der Server muss nach jeder Änderung neu gestartet werden (**Strg + C**, dann wieder `node ...`). |
| Seite geht nicht auf | Adresse mit `http://localhost:8080` öffnen, nicht die HTML-Datei doppelklicken. |

> 💡 **Tipp:** Mit `node --watch 1_statische_seite.js` startet sich der Server
> bei jeder gespeicherten Änderung automatisch neu.

---

## 6. Diesen Ordner direkt ausprobieren

```bash
npm install
```
```bash
npm run beispiel1
```

(bzw. `npm run beispiel2` oder `npm run beispiel3`), dann
**http://localhost:8080** öffnen. Die Startseite enthält Formulare für alle
drei Beispiele.

---

## 7. Ideen zum Weiterbauen

- Einen zweiten Parameter auswerten: `/hallo?name=Mia&farbe=red` und die
  Überschrift in dieser Farbe anzeigen.
- Eine Route `/notizen` bauen, die nur den Inhalt von `notizen.txt` anzeigt.
- Zur Zeile auch die Uhrzeit speichern: `new Date().toLocaleString("de-DE")`.
- Statt einer `.txt`- eine `.csv`-Datei mit mehreren Spalten schreiben –
  so wie im Beispiel `06_server_client_chat`.

> ⚠️ Diese Beispiele sind zum Lernen gedacht. Eingaben werden ungeprüft in
> die Seite und die Datei geschrieben – für einen öffentlichen Server müsste
> man sie absichern.
