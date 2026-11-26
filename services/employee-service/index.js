const express = require("express");
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3001;

const suppliers = [
  { id: 1, name: "Highland Roast Co.", city: "Bengaluru", state: "KA" },
  { id: 2, name: "Coorg Arabica Estates", city: "Madikeri", state: "KA" },
];

app.get("/", (req, res) => {
  res.send("Employee Microservice Running");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "employee-service" });
});

app.get("/admin/suppliers", (req, res) => {
  res.json({ message: "Employee supplier management", data: suppliers });
});

app.post("/admin/suppliers", (req, res) => {
  const item = { id: suppliers.length + 1, ...req.body };
  suppliers.push(item);
  res.status(201).json({ message: "Supplier added", data: item });
});

app.listen(PORT, () => {
  console.log(`employee-service listening on port ${PORT}`);
});
