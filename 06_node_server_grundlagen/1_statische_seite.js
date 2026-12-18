// =====================================================================
//  Beispiel 1: Ein minimaler Express-Server
// ---------------------------------------------------------------------
//  Er macht nur eine Sache: Er liefert die Dateien aus dem Ordner
//  "public" an den Browser aus.
//
//  Starten:  node 1_statische_seite.js
//  Öffnen:   http://localhost:8080
//  Beenden:  Strg + C im Terminal
// =====================================================================

import express from "express";

const app = express(); // unsere Server-App
const PORT = 8080;     // die "Türnummer", unter der der Server erreichbar ist

// Alles, was im Ordner "public" liegt, darf der Browser abrufen.
// Ruft man nur "/" auf, wird automatisch public/index.html geschickt.
app.use(express.static("public"));

// Server starten und auf Anfragen warten
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
