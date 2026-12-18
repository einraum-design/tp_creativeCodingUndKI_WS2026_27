// =====================================================================
//  Beispiel 2: Einen Wert in der URL mitschicken
// ---------------------------------------------------------------------
//  Der Browser ruft z. B. diese Adresse auf:
//
//      http://localhost:8080/hallo?name=Mia
//                            ─┬───  ─┬──────
//                             │      └─ Parameter (nach dem "?")
//                             └──────── Route (Pfad)
//
//  Der Server liest "name" aus und baut daraus eine neue Seite.
//
//  Starten:  node 2_url_parameter.js
// =====================================================================

import express from "express";

const app = express();
const PORT = 8080;

// wie in Beispiel 1: die Startseite aus "public" ausliefern
app.use(express.static("public"));

// NEU: eine eigene Route "/hallo"
// req = Request  (die Anfrage vom Browser)
// res = Response (unsere Antwort an den Browser)
app.get("/hallo", (req, res) => {
  // Alles nach dem "?" steckt in req.query
  const name = req.query.name || "Unbekannte*r";

  console.log("Anfrage für /hallo mit name =", name);

  // Wir schicken eine HTML-Seite zurück, in die der Name eingesetzt wird
  res.send(`
    <!DOCTYPE html>
    <html lang="de">
    <head><meta charset="UTF-8"><title>Hallo</title></head>
    <body>
      <h1>Hallo ${name}! 👋</h1>
      <p>Diese Seite hat der Server gerade eben extra für dich gebaut.</p>
      <p><a href="/">zurück</a></p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
  console.log(`Probier mal:   http://localhost:${PORT}/hallo?name=Mia`);
});
