// server.js
const express = require("express");
const { exec } = require("child_process");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

// Route pour récupérer la liste des suspects
app.get("/suspects", (req, res) => {
  exec("swipl -q -s enquete.pl -g \"findall(X,suspect(X),L),writeln(L).\" -t halt.", 
  (err, stdout) => {
    if (err) return res.status(500).send("Erreur Prolog suspects : " + err.message);
    const cleaned = stdout.trim().replace(/[\[\]\.\n]/g, "").split(",").map(s => s.trim()).filter(Boolean);
    res.json(cleaned);
  });
});

// Route pour récupérer la liste des crimes
app.get("/crimes", (req, res) => {
  exec("swipl -q -s enquete.pl -g \"findall(X,crime_type(X),L),writeln(L).\" -t halt.", 
  (err, stdout) => {
    if (err) return res.status(500).send("Erreur Prolog crimes : " + err.message);
    const cleaned = stdout.trim().replace(/[\[\]\.\n]/g, "").split(",").map(c => c.trim()).filter(Boolean);
    res.json(cleaned);
  });
});

// Route pour obtenir le verdict
app.get("/verdict", (req, res) => {
  const { suspect, crime } = req.query;
  if (!suspect || !crime) return res.status(400).send("Paramètres manquants");

  exec(`swipl -q -s enquete.pl -g "is_guilty(${suspect},${crime}) -> writeln('Coupable'); writeln('Innocent')." -t halt.`,
    (err, stdout) => {
      if (err) return res.status(500).send("Erreur Prolog verdict : " + err.message);
      res.send(stdout.trim());
    }
  );
});

// Route pour récupérer les suspects coupables d'un crime spécifique
app.get("/guilty", (req, res) => {
  const { crime } = req.query;
  if (!crime) return res.status(400).send("Paramètre de crime manquant");

  exec(`swipl -q -s enquete.pl -g "findall(S, (is_guilty(S,${crime})), L), writeln(L)." -t halt.`, 
  (err, stdout) => {
    if (err) return res.status(500).json([]); 
    const cleaned = stdout.trim().replace(/[\[\]\.\n]/g, "").split(",").map(s => s.trim()).filter(Boolean);
    res.json(cleaned);
  });
});

// Route pour récupérer le crime associé à un suspect spécifique
app.get("/associatedCrime", (req, res) => {
  const { suspect } = req.query;
  if (!suspect) return res.status(400).send("Paramètre de suspect manquant");

  exec(`swipl -q -s enquete.pl -g "findall(C, (is_guilty(${suspect},C)), L), writeln(L)." -t halt.`, 
  (err, stdout) => {
    if (err) return res.status(500).json([]); 
    const cleaned = stdout.trim().replace(/[\[\]\.\n]/g, "").split(",").map(c => c.trim()).filter(Boolean);
    res.json(cleaned);
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
