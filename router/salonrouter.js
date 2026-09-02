const express = require("express");
const router = express.Router();

const {
    getAllSalons,
    getSalonById,
    createSalon,
    updateSalon,
    deleteSalon
} = require("../model/salon");

const jwt = require("jsonwebtoken");

// JWT middleware
function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token required"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }
}


// GET /salons
router.get("/salons", async (req, res) => {
    try {
        const salons = await getAllSalons();

        res.status(200).json(salons);
    } catch (error) {
        res.status(500).json({
            message: "Error getting salons",
            error: error.message
        });
    }
});


// GET /salons/:id
router.get("/salons/:id", async (req, res) => {
    try {
        const salon = await getSalonById(req.params.id);

        if (!salon) {
            return res.status(404).json({
                message: "Salon not found"
            });
        }

        res.status(200).json(salon);
    } catch (error) {
        res.status(404).json({
            message: "Salon not found"
        });
    }
});


// POST /salons
router.post("/salons", verifyToken, async (req, res) => {
    try {
        const { name, city, address, rating } = req.body;

        if (!name || !city || !address || rating === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const salon = await createSalon({
            name,
            city,
            address,
            rating
        });

        res.status(201).json({
            message: "Salon created successfully",
            salon
        });
    } catch (error) {
        res.status(500).json({
            message: "Error creating salon",
            error: error.message
        });
    }
});


// PUT /salons/:id
router.put("/salons/:id", verifyToken, async (req, res) => {
    try {
        const { name, city, address, rating } = req.body;

        const salon = await updateSalon(req.params.id, {
            name,
            city,
            address,
            rating
        });

        res.status(200).json({
            message: "Salon updated successfully",
            salon
        });
    } catch (error) {
        res.status(500).json({
            message: "Error updating salon",
            error: error.message
        });
    }
});


// DELETE /salons/:id
router.delete("/salons/:id", verifyToken, async (req, res) => {
    try {
        await deleteSalon(req.params.id);

        res.status(200).json({
            message: "Salon deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting salon",
            error: error.message
        });
    }
});


module.exports = router;