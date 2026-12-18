import express from "express";

const app = express();
const PORT = 8080;

app.use(express.static("public"));


app.get("/hello", (req, res) => {
    let name = req.query.vorname || "Unbekannter";
    res.send(`<h1>Hello ${name}</h1><p>Seite vom server generiert</p>`);
});

app.listen(PORT, () => {
    console.log("Server läuft ...");
});