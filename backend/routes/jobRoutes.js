const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createJob,
  getJobs,
  getJob,
  updateJob,
} = require("../controllers/jobController");

router.post("/", auth(["admin"]), createJob);

router.get("/", auth(["admin"]), getJobs);

router.get("/:id", auth(["admin"]), getJob);

router.put("/:id", auth(["admin"]), updateJob);

module.exports = router;