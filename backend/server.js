const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Temporary product data
const products = [
  { id: 1, name: "T-Shirt", price: 15, image: "https://via.placeholder.com/100", description: "Cool cotton T-shirt" },
  { id: 2, name: "Shoes", price: 45, image: "https://via.placeholder.com/100", description: "Running shoes" },
  { id: 3, name: "Watch", price: 30, image: "https://via.placeholder.com/100", description: "Stylish wristwatch" }
];

app.get("/", (req, res) => {
  res.send("Server is running...");
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
