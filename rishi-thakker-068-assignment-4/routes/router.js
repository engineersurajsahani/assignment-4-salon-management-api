const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");
const Salon = require("../models/Salon");
const Service = require("../models/Service");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (request, response) => {
    try {
        const { username, email, password } = request.body;

        if (!username) {
            return response.status(400).json({ message: "Username is required" });
        }
        else if (!email) {
            return response.status(400).json({ message: "Email is required" });
        }
        else if (!password) {
            return response.status(400).json({ message: "Password is required" });
        }

        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return response.status(400).json({ message: "User with this email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ username, email, password: hashedPassword });
        response.status(201).json({ message: "User registered successfully", user: newUser });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.post("/login", async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email) {
            return response.status(400).json({ message: "Email is required" });
        }
        else if (!password) {
            return response.status(400).json({ message: "Password is required" });
        }

        const user = await User.findByEmail(email);
        if (!user) {
            return response.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return response.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, username: user.username },
            "itm",
            { expiresIn: "1d" }
        );

        response.status(200).json({ message: "Login successful", token });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.get("/salons/top", async (request, response) => {
    try {
        const salons = await Salon.findTopRated(5);
        response.status(200).json(salons);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.get("/salons/city/:city", async (request, response) => {
    try {
        const salons = await Salon.findByCity(request.params.city);
        response.status(200).json(salons);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.get("/salons", async (request, response) => {
    try {
        const salons = await Salon.findAll();
        response.status(200).json(salons);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.get("/salons/:id", async (request, response) => {
    try {
        const salon = await Salon.findById(request.params.id);
        if (!salon) {
            return response.status(404).json({ message: "Salon not found" });
        }
        response.status(200).json(salon);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.post("/salons", authMiddleware, async (request, response) => {
    try {
        const { name, city, address, rating } = request.body;

        if (!name) {
            return response.status(400).json({ message: "Name is required" });
        }
        else if (!city) {
            return response.status(400).json({ message: "City is required" });
        }
        else if (!address) {
            return response.status(400).json({ message: "Address is required" });
        }

        const salon = await Salon.create({ name, city, address, rating: rating || 0 });
        response.status(201).json({ message: "Salon created successfully", createdSalon: salon });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.put("/salons/:id", authMiddleware, async (request, response) => {
    try {
        const { name, city, address, rating } = request.body;

        if (!name) {
            return response.status(400).json({ message: "Name is required" });
        }
        else if (!city) {
            return response.status(400).json({ message: "City is required" });
        }
        else if (!address) {
            return response.status(400).json({ message: "Address is required" });
        }

        const salon = await Salon.findByIdAndUpdate(request.params.id, { name, city, address, rating });
        if (!salon) {
            return response.status(404).json({ message: "Salon not found" });
        }
        response.status(200).json({ message: "Salon updated successfully", updatedSalon: salon });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.delete("/salons/:id", authMiddleware, async (request, response) => {
    try {
        const salon = await Salon.findByIdAndDelete(request.params.id);
        if (!salon) {
            return response.status(404).json({ message: "Salon not found" });
        }
        response.status(200).json({ message: "Salon deleted successfully", deletedSalon: salon });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.get("/salons/:id/services", async (request, response) => {
    try {
        const services = await Service.findBySalonId(request.params.id);
        response.status(200).json(services);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.post("/salons/:id/services", authMiddleware, async (request, response) => {
    try {
        const { serviceName, price, duration, isAvailable } = request.body;

        if (!serviceName) {
            return response.status(400).json({ message: "Service name is required" });
        }
        else if (!price) {
            return response.status(400).json({ message: "Price is required" });
        }

        const service = await Service.create({
            salonId: request.params.id,
            serviceName,
            price,
            duration,
            isAvailable: isAvailable === undefined ? true : isAvailable
        });
        response.status(201).json({ message: "Service added successfully", createdService: service });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.get("/services/available", async (request, response) => {
    try {
        const services = await Service.findAvailable();
        response.status(200).json(services);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.put("/services/:id", authMiddleware, async (request, response) => {
    try {
        const { serviceName, price, duration, isAvailable } = request.body;

        if (!serviceName) {
            return response.status(400).json({ message: "Service name is required" });
        }
        else if (!price) {
            return response.status(400).json({ message: "Price is required" });
        }

        const service = await Service.findByIdAndUpdate(request.params.id, { serviceName, price, duration, isAvailable });
        if (!service) {
            return response.status(404).json({ message: "Service not found" });
        }
        response.status(200).json({ message: "Service updated successfully", updatedService: service });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.delete("/services/:id", authMiddleware, async (request, response) => {
    try {
        const service = await Service.findByIdAndDelete(request.params.id);
        if (!service) {
            return response.status(404).json({ message: "Service not found" });
        }
        response.status(200).json({ message: "Service deleted successfully", deletedService: service });
    }
    catch (error) {
        response.status(500).json({ message: error.message });
    }
});

module.exports = router;
