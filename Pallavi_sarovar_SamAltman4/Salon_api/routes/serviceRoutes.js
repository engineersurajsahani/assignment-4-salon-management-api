const express = require("express");

const {
    editService,
    removeService,
    availableServices
} = require("../controllers/serviceController");

const authenticateToken =
    require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/available",
    availableServices
);

router.put(
    "/:id",
    authenticateToken,
    editService
);

router.delete(
    "/:id",
    authenticateToken,
    removeService
);

module.exports = router;