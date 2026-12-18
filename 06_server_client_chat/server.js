// =====================================================================
//  Wunschlisten-Chat – der SERVER
// ---------------------------------------------------------------------
//  Starten:   npm install   (nur beim ersten Mal)
//             npm start
//
//  Der Server macht drei Dinge:
//   1. Er liefert die Webseiten aus dem Ordner "public" aus.
//   2. Er nimmt Wünsche entgegen  (POST /api/wunsch),
//      fragt die KI ("Weihnachtsmann") und speichert alles in der CSV.
//   3. Er gibt die gespeicherte Wunschliste heraus (GET /api/wuensche).
// =====================================================================

import express from "express";
import os from "os";

import { wunschSpeichern, alleWuenscheLesen, CSV_DATEI } from "./tabelle.js";
import { weihnachtsmannFragen } from "./weihnachtsmann-ki.js";

const PORT = 3333;
const app = express();

// Damit der Server JSON-Daten aus dem Browser lesen kann (req.body)
app.use(express.json());

// Alle Dateien aus "public" (HTML, CSS, JS) sind direkt im Browser abrufbar
app.use(express.static("public"));

// ---------------------------------------------------------------------
//  1) Ein Kind schickt einen Wunsch
//     Browser sendet:   { name: "Mia", nachricht: "Ich hätte gern ein Pony" }
//     Server antwortet: { wunsch: "Pony", antwort: "Ho ho ho, liebe Mia ..." }
// ---------------------------------------------------------------------
app.post("/api/wunsch", async (req, res) => {
  const name = req.body.name;
  const nachricht = req.body.nachricht;

  console.log(`📨 Neue Nachricht von ${name}: ${nachricht}`);

  // Die KI liest die Nachricht, erkennt den Wunsch und schreibt eine Antwort
  const ergebnis = await weihnachtsmannFragen(name, nachricht);

  console.log(`🎁 Erkannter Wunsch: ${ergebnis.wunsch}`);

  // Alles zusammen in die Tabelle schreiben
  wunschSpeichern(name, nachricht, ergebnis.wunsch);

  // Antwort zurück an den Browser des Kindes
  res.json(ergebnis);
});

// ---------------------------------------------------------------------
//  2) Die Weihnachtsmann-Seite holt sich die ganze Wunschliste
// ---------------------------------------------------------------------
app.get("/api/wuensche", (req, res) => {
  res.json(alleWuenscheLesen());
});

// Die CSV-Datei zum Herunterladen (z. B. zum Öffnen in Excel)
app.get("/wuensche.csv", (req, res) => {
  res.download(CSV_DATEI);
});

// ---------------------------------------------------------------------
//  Server starten
// ---------------------------------------------------------------------
app.listen(PORT, () => {
  console.log("🎅 Wunschlisten-Server läuft!");
  console.log(`   Auf diesem Rechner:    http://localhost:${PORT}`);

  // Adresse im WLAN anzeigen, damit andere Geräte mitmachen können
  for (const adressen of Object.values(os.networkInterfaces())) {
    for (const adresse of adressen) {
      if (adresse.family === "IPv4" && !adresse.internal) {
        console.log(`   Für andere im WLAN:    http://${adresse.address}:${PORT}`);
      }
    }
  }
  console.log(`   Weihnachtsmann-Seite:  http://localhost:${PORT}/weihnachtsmann-login.html`);
});
