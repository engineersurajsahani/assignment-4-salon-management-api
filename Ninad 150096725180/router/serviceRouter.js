const express = require('express');
const Service = require('../models/Service');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// Get available services
router.get(`/available`, async (request, response) => {
    try {
        const services = await Service.findAvailable();
        response.status(200).json(services);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Update service (JWT required)
router.put(`/:id`, verifyToken, async (request, response) => {
    try {
        const service = await Service.findByIdAndUpdate(request.params.id, request.body);
        if (!service) {
            return response.status(404).json({ message: `Service not found` });
        }
        response.status(200).json({ message: "Service updated successfully", updatedService: service });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

// Delete service (JWT required)
router.delete(`/:id`, verifyToken, async (request, response) => {
    try {
        const service = await Service.findByIdAndDelete(request.params.id);
        if (!service) {
            return response.status(404).json({ message: `Service not found` });
        }
        response.status(200).json({ message: "Service deleted successfully", deletedService: service });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

module.exports = router;
