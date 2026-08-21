const express = require("express");

const {
    getSalons,
    getSalon,
    addSalon,
    editSalon,
    removeSalon,
    topSalons,
    salonsByCity,
    getSalonServices,
    addSalonService
} = require("../controllers/salonController");

const authenticateToken =
    require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getSalons);

router.get("/top", topSalons);

router.get("/city/:city", salonsByCity);

router.get("/:id", getSalon);

router.post(
    "/",
    authenticateToken,
    addSalon
);

router.put(
    "/:id",
    authenticateToken,
    editSalon
);

router.delete(
    "/:id",
    authenticateToken,
    removeSalon
);

router.get(
    "/:id/services",
    getSalonServices
);

router.post(
    "/:id/services",
    authenticateToken,
    addSalonService
);

module.exports = router;