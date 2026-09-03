const express = require("express");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const salonRoutes = require("./routes/salonRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const logger = require("./middleware/logger");

const app = express();

const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Salon APIs"
  });
});

app.use("/", authRoutes);
app.use("/salons", salonRoutes);
app.use("/", serviceRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});