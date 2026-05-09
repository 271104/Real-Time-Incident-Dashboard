const express = require("express");
const cors = require("cors");
const initialIncidents = require("./data/incidents.json");

const app = express();

app.use(cors());
app.use(express.json());

let incidents = [...initialIncidents];

app.get("/", (req, res) => {
  res.send("Incident Dashboard API Running");
});

app.get("/api/incidents", (req, res) => {
  res.json(incidents);
});

app.post("/api/incidents", (req, res) => {
  const newIncident = {
    id: Date.now(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };

  incidents.unshift(newIncident);

  res.status(201).json(newIncident);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});