const express = require('express');

const {
    getSalonServices,
    addService,
    editService,
    removeService,
    availableServices
} = require('../controllers/serviceController');

const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// GET /services/available
router.get('/available', availableServices);

// GET /services/salon/:id
// Not used directly; salon routes handle /salons/:id/services

// PUT /services/:id
router.put('/:id', authMiddleware, editService);

// DELETE /services/:id
router.delete('/:id', authMiddleware, removeService);

module.exports = router;