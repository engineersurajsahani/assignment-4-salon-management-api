require("dotenv").config();

const express = require("express");
const authRoutes = require("./routes/authRoutes");
const salonRoutes = require("./routes/salonRoutes");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "Salon Management API is running" });
});

app.use("/", authRoutes);
app.use("/", salonRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
