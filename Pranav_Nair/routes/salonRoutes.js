const express = require('express');
const authenticate = require('../middleware/auth');
const {
  getAllSalons,
  getTopSalons,
  getSalonsByCity,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon,
} = require('../controllers/salonController');
const {
  getServicesBySalon,
  createService,
} = require('../controllers/serviceController');

const router = express.Router();

// Extra task: top 5 salons by rating (must be before /:id)
router.get('/top', getTopSalons);

// Extra task: filter by city
router.get('/city/:city', getSalonsByCity);

// Public
router.get('/', getAllSalons);
router.get('/:id', getSalonById);

// Protected — salon CRUD
router.post('/', authenticate, createSalon);
router.put('/:id', authenticate, updateSalon);
router.delete('/:id', authenticate, deleteSalon);

// Services nested under salon
router.get('/:id/services', getServicesBySalon);
router.post('/:id/services', authenticate, createService);

module.exports = router;
