// =====================================================================
//  Wunschlisten-Chat – der CLIENT (läuft im Browser)
// ---------------------------------------------------------------------
//  Ablauf:
//   1. Kind tippt Name + Nachricht und klickt "Abschicken"
//   2. Wir zeigen die Nachricht im Chat an
//   3. Wir schicken sie per fetch() an den Server  (POST /api/wunsch)
//   4. Der Server antwortet mit { wunsch, antwort }
//   5. Wir zeigen die Antwort des Weihnachtsmanns im Chat an
// =====================================================================

const formular = document.getElementById("formular");
const nameFeld = document.getElementById("name");
const nachrichtFeld = document.getElementById("nachricht");
const sendenKnopf = document.getElementById("senden");
const verlauf = document.getElementById("verlauf");

formular.addEventListener("submit", async (event) => {
  event.preventDefault(); // Seite soll beim Abschicken nicht neu laden

  const name = nameFeld.value.trim();
  const nachricht = nachrichtFeld.value.trim();

  // 2. eigene Nachricht anzeigen und Eingabefeld leeren
  nachrichtAnzeigen(nachricht, "kind");
  nachrichtFeld.value = "";
  sendenKnopf.disabled = true;
  const warteBlase = nachrichtAnzeigen("Der Weihnachtsmann schreibt ...", "weihnachtsmann warten");

  // 3. an den Server schicken
  const response = await fetch("/api/wunsch", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name, nachricht: nachricht }),
  });

  // 4. Antwort des Servers lesen
  const daten = await response.json();

  // 5. Antwort anzeigen (die "schreibt ..."-Blase wird ersetzt)
  warteBlase.remove();
  nachrichtAnzeigen(daten.antwort, "weihnachtsmann");
  sendenKnopf.disabled = false;
  nachrichtFeld.focus();
});

// Eine Sprechblase in den Verlauf einfügen.
// "wer" ist eine CSS-Klasse: "kind" (rechts) oder "weihnachtsmann" (links)
function nachrichtAnzeigen(text, wer) {
  const blase = document.createElement("div");
  blase.className = "nachricht " + wer;
  blase.textContent = text;
  verlauf.appendChild(blase);
  verlauf.scrollTop = verlauf.scrollHeight; // nach unten scrollen
  return blase;
}
