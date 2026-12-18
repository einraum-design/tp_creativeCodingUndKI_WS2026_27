// =====================================================================
//  Wunschlisten-Chat – die TABELLE (CSV-Datei)
// ---------------------------------------------------------------------
//  CSV = "comma separated values": eine einfache Textdatei, in der
//  jede Zeile ein Eintrag ist. Die Spalten sind hier durch ";" getrennt,
//  so kann Excel die Datei direkt richtig öffnen.
//
//  Beispiel wuensche.csv:
//    zeit;name;nachricht;wunsch
//    "08.12.2026, 10:15:00";"Mia";"Ich hätte so gern ein Pony!";"Pony"
// =====================================================================

import fs from "fs";

export const CSV_DATEI = "wuensche.csv";
const KOPFZEILE = "zeit;name;nachricht;wunsch";

// Gibt es die Datei noch nicht, legen wir sie mit der Kopfzeile an
if (!fs.existsSync(CSV_DATEI)) {
  fs.writeFileSync(CSV_DATEI, KOPFZEILE + "\n");
}

// ---------------------------------------------------------------------
//  Eine neue Zeile ans Ende der Datei anhängen
// ---------------------------------------------------------------------
export function wunschSpeichern(name, nachricht, wunsch) {
  const zeit = new Date().toLocaleString("de-DE");

  const zeile = [zeit, name, nachricht, wunsch]
    .map(feldVorbereiten)
    .join(";");

  fs.appendFileSync(CSV_DATEI, zeile + "\n");
}

// ---------------------------------------------------------------------
//  Die ganze Datei lesen und als Liste von Objekten zurückgeben:
//  [ { zeit: "...", name: "Mia", nachricht: "...", wunsch: "Pony" }, ... ]
// ---------------------------------------------------------------------
export function alleWuenscheLesen() {
  const text = fs.readFileSync(CSV_DATEI, "utf8");

  const zeilen = text.split("\n").filter((zeile) => zeile !== "");
  zeilen.shift(); // die Kopfzeile brauchen wir nicht

  return zeilen.map((zeile) => {
    const [zeit, name, nachricht, wunsch] = zeileZerlegen(zeile);
    return { zeit, name, nachricht, wunsch };
  });
}

// ---------------------------------------------------------------------
//  Hilfsfunktionen
// ---------------------------------------------------------------------

// Ein Feld wird in "Anführungszeichen" gesetzt. So darf im Text auch ein
// ";" vorkommen. Anführungszeichen im Text werden verdoppelt ("" statt "),
// Zeilenumbrüche durch Leerzeichen ersetzt (eine Zeile = ein Eintrag).
function feldVorbereiten(wert) {
  const text = String(wert ?? "").replace(/\r?\n/g, " ");
  return '"' + text.replace(/"/g, '""') + '"';
}

// Das Gegenstück: eine Zeile Zeichen für Zeichen wieder in Felder zerlegen.
function zeileZerlegen(zeile) {
  const felder = [];
  let feld = "";
  let inAnfuehrungszeichen = false;

  for (let i = 0; i < zeile.length; i++) {
    const zeichen = zeile[i];

    if (inAnfuehrungszeichen) {
      if (zeichen === '"' && zeile[i + 1] === '"') {
        feld += '"'; // verdoppeltes "" bedeutet ein echtes "
        i++;
      } else if (zeichen === '"') {
        inAnfuehrungszeichen = false; // Feld zu Ende
      } else {
        feld += zeichen;
      }
    } else if (zeichen === '"') {
      inAnfuehrungszeichen = true; // Feld beginnt
    } else if (zeichen === ";") {
      felder.push(feld); // nächste Spalte
      feld = "";
    }
  }
  felder.push(feld);
  return felder;
}
