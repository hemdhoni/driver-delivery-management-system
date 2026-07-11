const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  assignDriver,
  getAssignedJobs,
  updateDeliveryStatus,
} = require("../controllers/assignmentController");

router.post(
  "/assign",
  auth(["admin"]),
  assignDriver
);

router.get(
  "/my-jobs",
  auth(["driver"]),
  getAssignedJobs
);

router.put(
  "/status/:id",
  auth(["driver"]),
  updateDeliveryStatus
);

module.exports = router;