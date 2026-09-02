const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/auth");
const {
  listSalons,
  getSalon,
  createSalon,
  updateSalon,
  deleteSalon,
} = require("../controllers/salonController");

router.get("/salons", listSalons);
router.get("/salons/:id", getSalon);

router.post("/salons", requireAuth, createSalon);
router.put("/salons/:id", requireAuth, updateSalon);
router.delete("/salons/:id", requireAuth, deleteSalon);

module.exports = router;
