const express = require("express");

const {
  getSalons,
  getSalon,
  addSalon,
  editSalon,
  removeSalon,
  getTopRatedSalons,
  getSalonsByCityController
} = require("../controllers/salonController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getSalons);
router.get("/top", getTopRatedSalons);
router.get("/city/:city", getSalonsByCityController);
router.get("/:id", getSalon);

router.post("/", authMiddleware, addSalon);
router.put("/:id", authMiddleware, editSalon);
router.delete("/:id", authMiddleware, removeSalon);

module.exports = router;