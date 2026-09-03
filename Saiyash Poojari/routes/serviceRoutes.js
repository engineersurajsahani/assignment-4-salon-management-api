const express = require("express");

const {
  getSalonServices,
  addService,
  editService,
  removeService,
  getAvailable
} = require("../controllers/serviceController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/salons/:id/services", getSalonServices);
router.get("/services/available", getAvailable);

router.post("/salons/:id/services", authMiddleware, addService);
router.put("/services/:id", authMiddleware, editService);
router.delete("/services/:id", authMiddleware, removeService);

module.exports = router;