#include <Servo.h>

Servo myServo;

void setup() {
  myServo.attach(5);
}

void loop() {
  int potiVal = analogRead(0); // 0 - 1023
  int winkel = map(potiVal, 0, 1023, 0, 270);

  //int winkel = round(random(0, 270));
  myServo.write(winkel);

  delay(50);

}
