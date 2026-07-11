const DeliveryJob = require("../models/DeliveryJob");
const Driver = require("../models/Driver");

exports.assignDriver = async (req, res) => {
  try {
    const { jobId, driverId } = req.body;

    const job = await DeliveryJob.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const driver = await Driver.findById(driverId);

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    job.assignedDriver = driverId;

    await job.save();

    res.json({
      success: true,
      message: "Driver assigned successfully",
      data: job,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

exports.getAssignedJobs = async (req, res) => {

  try {

    const driver = await Driver.findOne({
      userId: req.user.id,
    });

    const jobs = await DeliveryJob.find({
      assignedDriver: driver._id,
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

exports.updateDeliveryStatus = async (req, res) => {

  try {

    const { status } = req.body;

    const job = await DeliveryJob.findById(req.params.id);

    job.deliveryStatus = status;

    await job.save();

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