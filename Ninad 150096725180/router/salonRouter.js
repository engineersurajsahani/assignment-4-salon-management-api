const express = require('express');
const Salon = require('../models/Salon');
const Service = require('../models/Service');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// Get all salons
router.get(`/`, async (request, response) => {
    try {
        const salons = await Salon.findAll();
        response.status(200).json(salons);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Top 5 salons by rating
router.get(`/top`, async (request, response) => {
    try {
        const salons = await Salon.findTop(5);
        response.status(200).json(salons);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Filter by city
router.get(`/city/:city`, async (request, response) => {
    try {
        const salons = await Salon.findByCity(request.params.city);
        response.status(200).json(salons);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Get salon by id
router.get(`/:id`, async (request, response) => {
    try {
        const salon = await Salon.findById(request.params.id);
        if (!salon) {
            return response.status(404).json({ message: `Salon not found` });
        }
        response.status(200).json(salon);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Get all services of a salon
router.get(`/:id/services`, async (request, response) => {
    try {
        const services = await Service.findBySalonId(request.params.id);
        response.status(200).json(services);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Add new salon (JWT required)
router.post(`/`, verifyToken, async (request, response) => {
    try {
        const { name, city, address, rating } = request.body;
        if (!name) {
            return response.status(400).json({ message: `Name is required` });
        }
        if (!city) {
            return response.status(400).json({ message: `City is required` });
        }
        if (!address) {
            return response.status(400).json({ message: `Address is required` });
        }

        const salon = await Salon.create(request.body);
        response.status(201).json({ message: "Salon created successfully", createdSalon: salon });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Update salon (JWT required)
router.put(`/:id`, verifyToken, async (request, response) => {
    try {
        const salon = await Salon.findByIdAndUpdate(request.params.id, request.body);
        if (!salon) {
            return response.status(404).json({ message: `Salon not found` });
        }
        response.status(200).json({ message: "Salon updated successfully", updatedSalon: salon });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Delete salon (JWT required)
router.delete(`/:id`, verifyToken, async (request, response) => {
    try {
        const salon = await Salon.findByIdAndDelete(request.params.id);
        if (!salon) {
            return response.status(404).json({ message: `Salon not found` });
        }
        response.status(200).json({ message: "Salon deleted successfully", deletedSalon: salon });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Add service to a salon (JWT required)
router.post(`/:id/services`, verifyToken, async (request, response) => {
    try {
        const { serviceName, price, duration } = request.body;
        if (!serviceName) {
            return response.status(400).json({ message: `serviceName is required` });
        }
        if (price === undefined) {
            return response.status(400).json({ message: `Price is required` });
        }
        if (!duration) {
            return response.status(400).json({ message: `Duration is required` });
        }

        const serviceData = { ...request.body, salonId: request.params.id };
        const service = await Service.create(serviceData);
        response.status(201).json({ message: "Service added successfully", createdService: service });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

module.exports = router;
