const express = require("express");
require("dotenv").config();

const empRoute = require("./routes/empRoute");

const app = express();

const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Server is Started...");
});

// Employee Routes
app.use("/emp", empRoute);

// Server Start
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});