const express = require('express');
const salonController = require('../controllers/salonController');
const serviceController = require('../controllers/serviceController');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

// /top and /city/:city must be defined BEFORE /:id,
// otherwise Express would treat "top" or "city" as an id
router.get('/top', salonController.getTopSalons);
router.get('/city/:city', salonController.getSalonsByCity);

router.get('/', salonController.getAllSalons);
router.get('/:id', salonController.getSalonById);
router.post('/', verifyToken, salonController.createSalon);
router.put('/:id', verifyToken, salonController.updateSalon);
router.delete('/:id', verifyToken, salonController.deleteSalon);

// Services that belong to a salon
router.get('/:id/services', serviceController.getServicesBySalon);
router.post('/:id/services', verifyToken, serviceController.createServiceForSalon);

module.exports = router;
