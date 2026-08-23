const express = require('express');
const serviceController = require('../controllers/serviceController');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

// /available must come before /:id so it is not treated as an id
router.get('/available', serviceController.getAvailableServices);

router.put('/:id', verifyToken, serviceController.updateService);
router.delete('/:id', verifyToken, serviceController.deleteService);

module.exports = router;
