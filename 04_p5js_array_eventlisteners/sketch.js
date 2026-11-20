let catImage;

let meinText = "mein Text";

let speeches = ["Mamma mia! Jetzt reicht's aber!", 
  "Porca miseria – muss das sein?!", 
  "Ich glaub, mein Käse schmilzt! Basta!", 
  "Hey! Nicht mit mir, Capito?!", 
  "Jetzt ist Schluss mit lustig! Sono arrabbiato!"];

let indexSpeech = 0;

function preload(){
  catImage = loadImage("images/cat01.jpg");
}

function setup() {
  createCanvas(400, 400);

  // round: rundet die fließkommazahl zu einer Ganzzahl (int)
  indexSpeech = round(random(speeches.length-1)); // gibt eine random zahl 0 - 4
}

function draw() {
  background(220);

  image(catImage, 50, 50, catImage.width/2, catImage.height/2);

  textAlign(CENTER, CENTER);
  text(speeches[indexSpeech], 200, 200);

  // innerhalb der function draw wird 60 mal je Sekunde ausgeführt
  if(mouseIsPressed){
   
  }
}

// Event handler -> wird nur einmal je Event ausgeführt
function mousePressed(){
   indexSpeech = round(random(speeches.length-1));
}