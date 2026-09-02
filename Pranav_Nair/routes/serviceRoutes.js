const express = require('express');
const authenticate = require('../middleware/auth');
const {
  getAvailableServices,
  updateService,
  deleteService,
} = require('../controllers/serviceController');

const router = express.Router();

// Extra task: available services
router.get('/available', getAvailableServices);

// Protected — service CRUD
router.put('/:id', authenticate, updateService);
router.delete('/:id', authenticate, deleteService);

module.exports = router;
