const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getAvailableServices,
  getServiceById,
  updateService,
  deleteService
} = require('../controllers/serviceController');

const router = express.Router();

// /available before /:id, same reason as /salons/top.
router.get('/available', getAvailableServices);

router.get('/:id', getServiceById);
router.put('/:id', authMiddleware, updateService);
router.delete('/:id', authMiddleware, deleteService);

module.exports = router;
