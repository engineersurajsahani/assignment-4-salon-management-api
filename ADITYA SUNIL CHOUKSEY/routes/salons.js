const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getSalons,
  getTopSalons,
  getSalonsByCity,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon
} = require('../controllers/salonController');
const {
  getServicesBySalon,
  createService
} = require('../controllers/serviceController');

const router = express.Router();

// /top and /city/:city are declared before /:id so the id param does not swallow them.
router.get('/top', getTopSalons);
router.get('/city/:city', getSalonsByCity);

router.get('/', getSalons);
router.post('/', authMiddleware, createSalon);

router.get('/:id', getSalonById);
router.put('/:id', authMiddleware, updateSalon);
router.delete('/:id', authMiddleware, deleteSalon);

// Services nested under a salon.
router.get('/:id/services', getServicesBySalon);
router.post('/:id/services', authMiddleware, createService);

module.exports = router;
