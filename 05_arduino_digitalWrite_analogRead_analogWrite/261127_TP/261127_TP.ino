void setup() {
  // ist pin Eingabe oder AusgabePin
  pinMode(2, OUTPUT);

}

void loop() {
  // lese den Wert, der am analogPin 0 anliegt
  // Werte sind 10bit -> 0 - 1023
  int sensorVal = analogRead(0);

  // auf Pin nur 2 AUSGEBEN: Anschalten
  digitalWrite(2, HIGH);

  // warte (1000 ms) solange, wie wie der Wert vom drehpoti eingestellt ist.
  delay(sensorVal);

  digitalWrite(2, LOW);

  delay(sensorVal);

  // analogwert an Pin 3 schreiben -> PWM Signal -> Werte 0 - 255
  //int pwmValue = round(sensorVal/4.0); // geteilt durch 4 um die werte 0-1023 zu Werten 0-255 umzurechnen
  
  // float OUT = map(IN, IN_MIN, IN_MAX, OUT_MIN, OUT_MAX);
  int pwmValue = round(map(sensorVal, 0, 1023, 0, 255));
  analogWrite(3, pwmValue);
}
