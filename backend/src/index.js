const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.json({ message: "e-Kredit Pranata TI Backend Ready" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});