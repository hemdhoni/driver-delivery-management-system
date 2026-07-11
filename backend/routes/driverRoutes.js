const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    addDriver,
    getDrivers,
    getDriver,
    updateDriver,
    deleteDriver
} = require("../controllers/driverController");

router.post("/", auth(["admin"]), addDriver);

router.get("/", auth(["admin"]), getDrivers);

router.get("/:id", auth(["admin"]), getDriver);

router.put("/:id", auth(["admin"]), updateDriver);

router.delete("/:id", auth(["admin"]), deleteDriver);

module.exports = router;