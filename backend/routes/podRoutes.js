const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createPOD,
  getPODByJob,
} = require("../controllers/podController");

router.post("/", auth(["driver"]), createPOD);

router.get("/:jobId", auth(["admin", "driver"]), getPODByJob);

module.exports = router;