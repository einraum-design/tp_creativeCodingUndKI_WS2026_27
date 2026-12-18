// =====================================================================
//  Wunschlisten-Chat – die KI ("der Weihnachtsmann")
// ---------------------------------------------------------------------
//  Wir schicken die Nachricht des Kindes an Claude (KI von Anthropic).
//  Claude soll zwei Dinge zurückgeben – als JSON, damit unser Programm
//  die Teile sicher auseinandernehmen kann:
//
//    { "wunsch": "Pony", "antwort": "Ho ho ho, liebe Mia ..." }
//
//  Dafür braucht der Server einen API-Schlüssel in der Umgebungsvariable
//  ANTHROPIC_API_KEY (siehe README.md).
// =====================================================================

import Anthropic from "@anthropic-ai/sdk";

// Der Client liest den Schlüssel automatisch aus ANTHROPIC_API_KEY
const client = new Anthropic();

// Die "Rollenbeschreibung" für die KI – hier kann man gut herumspielen!
const ANWEISUNG = `
Du bist der Weihnachtsmann und beantwortest Nachrichten von Kindern.

1. Lies die Nachricht und finde heraus, was sich das Kind wünscht.
   Schreib den Wunsch ganz kurz auf (z. B. "Pony" oder "Lego-Feuerwehr").
   Wünscht es sich mehrere Dinge, trenne sie mit Kommas.
   Steht kein Wunsch in der Nachricht, schreib "kein Wunsch".

2. Schreib eine kurze, herzliche Antwort (2–4 Sätze) als Weihnachtsmann.
   Sprich das Kind mit seinem Namen an. Versprich nichts fest,
   aber mach Vorfreude. Ein "Ho ho ho!" passt gut.
`;

// Die Form der Antwort, die wir von der KI erwarten (JSON-Schema)
const ANTWORT_FORMAT = {
  type: "json_schema",
  schema: {
    type: "object",
    properties: {
      wunsch: { type: "string" },
      antwort: { type: "string" },
    },
    required: ["wunsch", "antwort"],
    additionalProperties: false,
  },
};

// ---------------------------------------------------------------------
//  Nachricht an die KI schicken und { wunsch, antwort } zurückgeben
// ---------------------------------------------------------------------
export async function weihnachtsmannFragen(name, nachricht) {
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      system: ANWEISUNG,
      messages: [
        { role: "user", content: `Name des Kindes: ${name}\nNachricht: ${nachricht}` },
      ],
      output_config: {
        effort: "low", // kurze Chat-Antwort: wenig "Nachdenken" reicht
        format: ANTWORT_FORMAT,
      },
      // Falls das Modell eine Anfrage ablehnt, springt automatisch
      // ein anderes Modell ein (Sicherheitsnetz von Anthropic).
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    });

    if (response.stop_reason === "refusal") {
      throw new Error("Die KI hat die Anfrage abgelehnt.");
    }

    // Den Text-Teil der Antwort suchen – er enthält unser JSON
    const textBlock = response.content.find((block) => block.type === "text");
    return JSON.parse(textBlock.text);
  } catch (fehler) {
    // Kein Schlüssel, kein Internet, ...? Dann trotzdem freundlich antworten.
    console.error("⚠️  KI-Fehler:", fehler.message);
    return {
      wunsch: "(nicht erkannt)",
      antwort: `Ho ho ho, ${name}! Meine Wichtel-Post ist gerade eingeschneit. Deine Nachricht habe ich aber sicher aufgeschrieben!`,
    };
  }
}
