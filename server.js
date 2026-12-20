const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let stores = [
  { id: 1, name: "Toko Berkah", area: "Magelang" }
];

let visits = [];

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/stores", (req, res) => {
  res.json(stores);
});

app.post("/api/visits", (req, res) => {
  const { storeName, items = [], note = "" } = req.body;
  const total = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  );

  const visit = {
    id: `INV-${Date.now()}`,
    storeName,
    items,
    total,
    note,
    createdAt: new Date().toISOString()
  };

  visits.push(visit);
  res.status(201).json(visit);
});

app.get("/api/visits", (req, res) => {
  res.json(visits);
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
