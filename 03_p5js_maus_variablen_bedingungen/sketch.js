// Processing Variablen
// mouseX, mouseY -> werden von p5 mit den aktuellen Mauspositions werten befüllt : int Ganzzahlen
// width, height -> enthalten die Breite und die Höhe vom canvas-element : int Ganzzahl
// mouseIsPressed -> enthält den Zustand der linken Maustaste : Bool true/false

// Elementare Variablentypen
// Bool -> true / false
// int -> "integre Zahlen" - Ganzzahlen --> -200, 0, 124, ...
// float -> floatingPointNumbers -> Fließkommazahln -> 0.253, -464.364, 0, 3.1564, ...
// char -> Character -> Zeichen -> 'a', '1', ' ', '=', ...

// Objekte (komplexe Variablen)
// color -> Farbe 
// p5.image -> Bild ist eine Ansammlung von vielen Farbpunkten
// p5.font -> Schriftarten




// Vergleichsoperatoren
// A > B --> A größer B
// A < B --> A kleiner B
// A >= B --> A größer oder gleich B
// A <= B --> A kleiner oder gleich B
// A != B --> A NICHT gleich B
// A == B --> A gleich B
// A === B --> A gleich B und gleicher Typ

// Variable definieren
let buttonX = 150;
let buttonY = 300;
let buttonD = 100;


function setup() {
  createCanvas(800, 400);
  // frameRate(24);
  createButton("hello");
}

function draw() {
  background(220);

  fill(255);
  ellipse(mouseY, mouseX, 50, 50);


  // if Bedingungen if(BEDINGUNG)
  if(mouseIsPressed){
    fill(255, 0, 0); 
  } else {
    fill(0, 0, 255);
  }
  


  rectMode(CENTER);
  // Rechnen mit den Mathematischen Operatoren: + - * / ()
  rect(width/2, height/2, 60, 60);

  // ist die Maus auf der rechten seite des canvas elements?
  if(mouseX > width/2){
    rectMode(CORNER);
    rect(width/2, 0, width/2, height);
    rect()
  }

  ellipse(buttonX, buttonY, buttonD, buttonD);

  buttonX = buttonX + 3;
  if(buttonX > width){
    buttonX = 0;
  }
}
