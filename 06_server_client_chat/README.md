# 06 – Wunschlisten-Chat (Server, Client & KI)

Kinder schreiben dem Weihnachtsmann im Browser. Ein Node-Server speichert jede
Nachricht in einer CSV-Tabelle, lässt eine KI den Wunsch herausfinden und eine
Antwort „vom Weihnachtsmann“ schreiben. Auf einer zweiten Seite sieht der
Weihnachtsmann die ganze Wunschliste.

## So hängt alles zusammen

```
 Browser (Kind)                 Node-Server                      KI (Claude)
 public/index.html              server.js
 public/chat.js
        │  POST /api/wunsch          │
        │  { name, nachricht }  ───► │ ── weihnachtsmann-ki.js ──► "Was wünscht sich das Kind?
        │                            │                              Schreib eine Antwort."
        │                            │ ◄── { wunsch, antwort } ────
        │                            │
        │                            │ ── tabelle.js ──► wuensche.csv
        │ ◄── { wunsch, antwort } ── │                   (zeit;name;nachricht;wunsch)
        ▼
  Antwort im Chat

 Browser (Weihnachtsmann)
 public/weihnachtsmann-login.html
 public/weihnachtsmann.js
        │  GET /api/wuensche  ─────► │ ── tabelle.js liest wuensche.csv
        │ ◄── [ {...}, {...} ] ───── │
        ▼
  Tabelle mit allen Wünschen
```

| Datei | Aufgabe |
| --- | --- |
| `server.js` | Startet den Server, liefert die Webseiten aus, verbindet alles |
| `weihnachtsmann-ki.js` | Fragt die KI: Wunsch erkennen + Antwort schreiben |
| `tabelle.js` | Schreibt und liest die CSV-Datei `wuensche.csv` |
| `public/index.html` + `chat.js` | Chat-Seite für die Kinder |
| `public/weihnachtsmann-login.html` + `weihnachtsmann.js` | Wunschliste als Tabelle |
| `public/style.css` | Aussehen beider Seiten |

## Starten

1. **Node.js** installieren (https://nodejs.org), falls noch nicht vorhanden.
2. Im Terminal in diesen Ordner wechseln und einmalig die Pakete installieren:

   ```bash
   npm install
   ```

3. **API-Schlüssel für die KI setzen.** Einen Schlüssel gibt es in der
   Claude Console (https://platform.claude.com) unter „API Keys“.

   ```bash
   export ANTHROPIC_API_KEY="sk-ant-..."
   ```

   (Windows PowerShell: `$env:ANTHROPIC_API_KEY="sk-ant-..."`)
   Ohne Schlüssel läuft alles trotzdem – der Weihnachtsmann antwortet dann mit
   einem Platzhaltertext und der Wunsch bleibt „(nicht erkannt)“.

4. Server starten:

   ```bash
   npm start
   ```

5. Im Browser öffnen:
   - Chat: http://localhost:3333
   - Weihnachtsmann: http://localhost:3333/weihnachtsmann-login.html

   Andere Geräte im selben WLAN nutzen die Adresse, die der Server beim Start
   im Terminal anzeigt (z. B. `http://192.168.0.23:3333`).

## Ideen zum Weiterbauen

- Die `ANWEISUNG` in `weihnachtsmann-ki.js` ändern: Soll der Weihnachtsmann
  reimen? Plattdeutsch sprechen? Nach dem Bravsein fragen?
- Eine weitere Spalte extrahieren lassen, z. B. `kategorie` (Spielzeug, Buch, …).
- Auf der Weihnachtsmann-Seite zählen, welcher Wunsch am häufigsten vorkommt.

> Hinweis: Dieses Beispiel läuft nur mit dem Node-Server, nicht über GitHub Pages.
> Es gibt bewusst keinen echten Login und keine Sicherheitsmaßnahmen.
