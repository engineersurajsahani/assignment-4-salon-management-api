const express = require('express');

const {
    getSalons,
    getSalon,
    addSalon,
    editSalon,
    removeSalon,
    topSalons,
    salonsByCity
} = require('../controllers/salonController');

const {
    getSalonServices,
    addService
} = require('../controllers/serviceController');

const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Extra routes
router.get('/top', topSalons);
router.get('/city/:city', salonsByCity);

// Salon service routes
router.get('/:id/services', getSalonServices);

router.post(
    '/:id/services',
    authMiddleware,
    addService
);

// Public salon routes
router.get('/', getSalons);
router.get('/:id', getSalon);

// Protected salon routes
router.post('/', authMiddleware, addSalon);
router.put('/:id', authMiddleware, editSalon);
router.delete('/:id', authMiddleware, removeSalon);

module.exports = router;