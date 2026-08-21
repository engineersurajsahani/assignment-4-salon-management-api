require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const salonRoutes = require("./routes/salonRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const logger = require("./middleware/logger");

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Salon APIs"
    });
});

app.use("/", authRoutes);
app.use("/salons", salonRoutes);
app.use("/services", serviceRoutes);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
});

server.on("error", (error) => {
    console.error("SERVER ERROR:", error);
});

process.on("SIGTERM", () => {
    console.log("SIGTERM received");
    server.close();
});

process.on("SIGINT", () => {
    console.log("SIGINT received");
    server.close();
});