// Pizzamännchen mit 6 Stimmungen
// Bei jedem Klick wechselt die Stimmung – und ein passender Spruch erscheint.
//
// Themen: Arrays, Funktionen, preload(), bezier()-Kurven, push()/pop()

// ------------------------------------------------------------
// Daten: Alle Arrays haben die gleiche Reihenfolge der Stimmungen
// Index 0 = neutral, 1 = wütend, 2 = glücklich, 3 = traurig, 4 = überrascht, 5 = zwinkernd
// ------------------------------------------------------------

let dateinamen = [
  "pizza_neutral.png",
  "pizza_angry.png",
  "pizza_happy.png",
  "pizza_sad.png",
  "pizza_surprised.png",
  "pizza_wink.png",
];

// Hier landen die geladenen Bilder (gleiche Reihenfolge wie dateinamen)
let pizzaBilder = [];

// Wie hoch hält die Pizza ihre Hände? (negativ = nach oben, positiv = nach unten)
// Werte sind relativ zur Pizzagröße.
let armHoehe = [0.15, -0.35, -0.5, 0.45, -0.6, 0.05];

// 6 Stimmungen x 5 Sprüche = ein Array aus Arrays (2D-Array)
let sprueche = [
  [
    "„Ciao! Na, alles im grünen Bereich?“",
    "„Piano, piano – immer mit der Ruhe!“",
    "„Schön, dass du da bist! Benvenuto!“",
    "„Alles gut, Amico. Was gibt's Neues?“",
    "„Mamma mia, heute wird ein guter Tag!“",
  ],
  [
    "„Mamma mia! Jetzt reicht's aber!“",
    "„Porca miseria – muss das sein?!“",
    "„Ich glaub, mein Käse schmilzt! Basta!“",
    "„Hey! Nicht mit mir, Capito?!“",
    "„Jetzt ist Schluss mit lustig! Sono arrabbiato!“",
  ],
  [
    "„Fantastico! Besser geht's nicht!“",
    "„La vita è bella – das Leben ist Pizza!“",
    "„Ich könnt die ganze Welt umarmen! Bellissimo!“",
    "„Heute läuft's! Andiamo, Amici!“",
    "„Che bello! Ich bin einfach glücklich!“",
  ],
  [
    "„Oh mamma mia ... heute ist nicht mein Tag.“",
    "„Warum immer ich? Che tristezza!“",
    "„Ich fühle mich gerade ziemlich durchgebacken ...“",
    "„Ach, wäre doch schon wieder morgen ...“",
    "„Un po' triste – ein bisschen traurig bin ich schon.“",
  ],
  [
    "„MAMMA MIA! Was war DAS denn?!“",
    "„Santa Madonna! Damit hab ich nicht gerechnet!“",
    "„Wow! Che sorpresa!“",
    "„Moment mal ... Was geht denn hier ab?!“",
    "„Porca pizza! Das ist ja unglaublich!“",
  ],
  [
    "„Na, Amico? Schon wieder Hunger auf mich?“",
    "„Pssst ... Ich verrate nichts. Segreto!“",
    "„Nicht so unschuldig schauen, ich kenn dich!“",
    "„Ciao Bella! Na, wer kann mir widerstehen?“",
    "„Ich bin vielleicht rund, aber alles andere als langweilig!“",
  ],
];

// Bilder für Hände und Schuhe
let handBild;
let schuhLinks;
let schuhRechts;

// Aktueller Zustand
let stimmung = 0; // Index der aktuellen Stimmung (0 bis 5)
let spruch = ""; // aktueller Spruch

// ------------------------------------------------------------
// preload() läuft VOR setup() – hier werden Bilder geladen
// ------------------------------------------------------------
function preload() {
  for (let i = 0; i < dateinamen.length; i++) {
    pizzaBilder[i] = loadImage("assets/" + dateinamen[i]);
  }
  // Es gibt nur eine Hand-Datei – die rechte Hand ist die gespiegelte linke.
  handBild = loadImage("assets/hand_left.png");
  schuhLinks = loadImage("assets/shoe_left.png");
  schuhRechts = loadImage("assets/shoe_right.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  neuerSpruch();
}

function draw() {
  background(255, 236, 200);

  // Größe der Pizza passt sich dem Fenster an
  // (die ganze Figur ist ca. 2 x p hoch, darunter bleibt Platz für den Spruch)
  let p = min(width * 0.36, height * 0.35);
  let mx = width / 2; // Mitte der Pizza
  let my = height * 0.04 + p * 0.8;

  // Leichtes Wippen, damit die Figur lebendig wirkt
  let wippen = sin(frameCount * 0.05) * p * 0.03;

  // Reihenfolge = Ebenen: was zuerst gezeichnet wird, liegt hinten
  zeichneBeine(mx, my, p);
  zeichneArme(mx, my + wippen, p);
  zeichnePizza(mx, my + wippen, p);
  zeichneHaende(mx, my + wippen, p);
  zeichneSpruch(p, my + p * 1.35);
}

// ------------------------------------------------------------
// Eigene Funktionen
// ------------------------------------------------------------

// Wo sitzt die Hand? Gibt einen Punkt (Vektor) zurück.
// seite = -1 für links, +1 für rechts
function handPosition(mx, my, p, seite) {
  let x = mx + seite * p * 0.95;
  let y = my + armHoehe[stimmung] * p + sin(frameCount * 0.08 + seite) * p * 0.03;
  return createVector(x, y);
}

function zeichneArme(mx, my, p) {
  stroke(60, 35, 20);
  strokeWeight(p * 0.045);
  noFill();

  for (let seite = -1; seite <= 1; seite += 2) {
    let startX = mx + seite * p * 0.4;
    let startY = my + p * 0.05;
    let hand = handPosition(mx, my, p, seite);

    // Gebogene Linie: Start, 2 Kontrollpunkte, Ende
    // Die Kontrollpunkte hängen nach unten – so entsteht ein "Ellbogen"
    bezier(
      startX, startY,
      startX + seite * p * 0.25, startY + p * 0.3,
      hand.x - seite * p * 0.2, hand.y + p * 0.3,
      hand.x, hand.y
    );
  }
}

function zeichneHaende(mx, my, p) {
  let groesse = p * 0.32;
  imageMode(CENTER);

  for (let seite = -1; seite <= 1; seite += 2) {
    let hand = handPosition(mx, my, p, seite);
    push();
    translate(hand.x, hand.y);
    // Das Bild zeigt mit den Fingern nach rechts.
    // Für die linke Seite spiegeln wir es mit scale(-1, 1).
    scale(seite, 1);
    // Bild so verschieben, dass das Handgelenk am Armende sitzt
    image(handBild, groesse * 0.4, 0, groesse, groesse);
    pop();
  }
}

function zeichneBeine(mx, my, p) {
  stroke(60, 35, 20);
  strokeWeight(p * 0.05);
  noFill();

  let schuhBreite = p * 0.4;
  let schuhHoehe = schuhBreite * 0.87;
  let fussY = my + p * 1.0;

  for (let seite = -1; seite <= 1; seite += 2) {
    let startX = mx + seite * p * 0.15;
    let startY = my + p * 0.4;
    let fussX = mx + seite * p * 0.3;

    // Knie zeigen leicht nach außen
    bezier(
      startX, startY,
      startX + seite * p * 0.25, startY + p * 0.2,
      fussX + seite * p * 0.1, fussY - p * 0.25,
      fussX, fussY
    );

    // Schuh: Öffnung oben sitzt am Beinende, Spitze zeigt nach außen
    imageMode(CENTER);
    let bild = seite < 0 ? schuhLinks : schuhRechts;
    image(bild, fussX + seite * schuhBreite * 0.18, fussY + schuhHoehe * 0.35, schuhBreite, schuhHoehe);
  }
}

function zeichnePizza(mx, my, p) {
  let bild = pizzaBilder[stimmung];
  imageMode(CENTER);
  // Höhe aus dem Seitenverhältnis des Bildes berechnen
  image(bild, mx, my, p, p * bild.height / bild.width);
}

// textY = Oberkante des Spruchs (direkt unter den Schuhen)
function zeichneSpruch(p, textY) {
  noStroke();
  fill(90, 40, 20);
  textAlign(CENTER, TOP);
  textStyle(BOLD);
  textSize(max(18, p * 0.08));
  // Text in einer Box, damit lange Sprüche umbrechen
  let boxBreite = min(width - 32, 700);
  text(spruch, (width - boxBreite) / 2, textY, boxBreite);

  // Kleiner Hinweis unten
  textStyle(NORMAL);
  textSize(14);
  fill(90, 40, 20, 140);
  text("Klick mich!", width / 2, height - 28);
}

// Wählt zufällig einen der 5 Sprüche zur aktuellen Stimmung
function neuerSpruch() {
  spruch = random(sprueche[stimmung]);
}

// Bei jedem Klick: nächste Stimmung (nach 5 wieder 0) und neuer Spruch
function mousePressed() {
  stimmung = (stimmung + 1) % pizzaBilder.length;
  neuerSpruch();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
