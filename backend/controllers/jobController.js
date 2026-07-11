const DeliveryJob = require("../models/DeliveryJob");

exports.createJob = async (req, res) => {
  try {
    const job = await DeliveryJob.create(req.body);

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getJobs = async (req, res) => {
  try {
const jobs = await DeliveryJob.find().populate({
  path: "assignedDriver",
  populate: {
    path: "userId",
    select: "name email",
  },
});

    res.json({
      success: true,
      data: jobs,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getJob = async (req, res) => {
  try {
  const job = await DeliveryJob.findById(req.params.id).populate({
  path: "assignedDriver",
  populate: {
    path: "userId",
    select: "name email",
  },
});
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.json({
      success: true,
      data: job,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await DeliveryJob.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json({
      success: true,
      data: job,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};