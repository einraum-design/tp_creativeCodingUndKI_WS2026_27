// =====================================================================
//  Beispiel 3: Den mitgeschickten Wert in einer Textdatei speichern
// ---------------------------------------------------------------------
//  Der Browser ruft z. B. auf:
//
//      http://localhost:8080/speichern?text=Kekse backen
//
//  Der Server hängt den Text als neue Zeile an die Datei "notizen.txt"
//  an und zeigt danach alle bisher gespeicherten Zeilen.
//
//  Starten:  node 3_in_datei_speichern.js
// =====================================================================

import express from "express";
import fs from "fs"; // NEU: "file system" – damit kann Node Dateien lesen und schreiben

const app = express();
const PORT = 8080;
const DATEI = "notizen.txt";

app.use(express.static("public"));

// Route aus Beispiel 2 bleibt erhalten
app.get("/hallo", (req, res) => {
  const name = req.query.name || "Unbekannte*r";
  res.send(`<h1>Hallo ${name}! 👋</h1><p><a href="/">zurück</a></p>`);
});

// NEU: Route "/speichern"
app.get("/speichern", (req, res) => {
  const text = req.query.text || "(leer)";

  // 1. Text als neue Zeile ans Ende der Datei hängen.
  //    Gibt es die Datei noch nicht, wird sie automatisch angelegt.
  fs.appendFileSync(DATEI, text + "\n");
  console.log("Gespeichert:", text);

  // 2. Die ganze Datei wieder einlesen ...
  const inhalt = fs.readFileSync(DATEI, "utf8");

  // 3. ... und als Seite zurückschicken.
  //    <pre> zeigt den Text mit seinen Zeilenumbrüchen an.
  res.send(`
    <!DOCTYPE html>
    <html lang="de">
    <head><meta charset="UTF-8"><title>Gespeichert</title></head>
    <body>
      <h1>✅ „${text}“ wurde gespeichert</h1>
      <h2>Inhalt von ${DATEI}:</h2>
      <pre>${inhalt}</pre>
      <p><a href="/">zurück</a></p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
  console.log(`Probier mal:   http://localhost:${PORT}/speichern?text=Hallo`);
});
