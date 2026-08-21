const express = require("express");

const {
  getSalons,
  getSalon,
  addSalon,
  editSalon,
  removeSalon,
  topSalons,
  salonsByCity
} = require("../controllers/salonController");

const {
  getSalonServices,
  addService
} = require("../controllers/serviceController");

const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

// Important: specific routes before /:id
router.get("/top", topSalons);
router.get("/city/:city", salonsByCity);

router.get("/", getSalons);
router.get("/:id", getSalon);

router.post("/", authenticateToken, addSalon);
router.put("/:id", authenticateToken, editSalon);
router.delete("/:id", authenticateToken, removeSalon);

// Services belonging to a salon
router.get("/:id/services", getSalonServices);
router.post("/:id/services", authenticateToken, addService);

module.exports = router;