const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const salonRoutes = require("./routes/salonRoutes");

const app = express();

app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", salonRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Salon APIs"
    });
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});