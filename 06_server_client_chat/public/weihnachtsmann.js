// =====================================================================
//  Wunschlisten-Chat – die WEIHNACHTSMANN-SEITE (läuft im Browser)
// ---------------------------------------------------------------------
//  Holt die Wunschliste vom Server (GET /api/wuensche) und baut daraus
//  eine HTML-Tabelle. Alle 5 Sekunden wird automatisch neu geladen.
// =====================================================================

const tabelle = document.getElementById("tabelle");
const anzahl = document.getElementById("anzahl");
const neuLadenKnopf = document.getElementById("neuLaden");

async function wuenscheLaden() {
  const response = await fetch("/api/wuensche");
  const wuensche = await response.json();
  // wuensche sieht so aus: [ { zeit, name, nachricht, wunsch }, ... ]

  anzahl.textContent = `${wuensche.length} Wünsche`;
  tabelle.innerHTML = ""; // alte Zeilen löschen

  // Neueste Wünsche zuerst anzeigen
  for (const eintrag of wuensche.reverse()) {
    const zeile = document.createElement("tr");
    zeile.appendChild(zelle(eintrag.zeit));
    zeile.appendChild(zelle(eintrag.name));
    zeile.appendChild(zelle(eintrag.nachricht));
    zeile.appendChild(zelle(eintrag.wunsch, "wunsch"));
    tabelle.appendChild(zeile);
  }
}

// Eine Tabellenzelle <td> mit Text erzeugen
function zelle(text, klasse) {
  const td = document.createElement("td");
  td.textContent = text;
  if (klasse) td.className = klasse;
  return td;
}

neuLadenKnopf.addEventListener("click", wuenscheLaden);
setInterval(wuenscheLaden, 5000); // alle 5 Sekunden
wuenscheLaden(); // einmal sofort beim Öffnen
