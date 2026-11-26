const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const suppliers = [
  { id: 1, name: "Highland Roast Co.", city: "Bengaluru", state: "KA" },
  { id: 2, name: "Coorg Arabica Estates", city: "Madikeri", state: "KA" },
  { id: 3, name: "Chikmagalur Bean Works", city: "Chikmagalur", state: "KA" },
];

app.get("/", (req, res) => {
  res.send("Customer Microservice Running on AWS ECS!");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "customer-service" });
});

app.get("/suppliers", (req, res) => {
  res.json({ message: "Supplier list from Customer Service", data: suppliers });
});

app.listen(PORT, () => {
  console.log(`customer-service listening on port ${PORT}`);
});
