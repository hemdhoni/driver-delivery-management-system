const ProofOfDelivery = require("../models/ProofOfDelivery");
const DeliveryJob = require("../models/DeliveryJob");

exports.createPOD = async (req, res) => {
  try {
    const {
      jobId,
      customerSignature,
      deliveryPhotoUrl,
      remarks,
    } = req.body;

    const job = await DeliveryJob.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Delivery Job not found",
      });
    }

    const pod = await ProofOfDelivery.create({
      jobId,
      customerSignature,
      deliveryPhotoUrl,
      remarks,
    });

    res.status(201).json({
      success: true,
      message: "Proof of Delivery saved successfully",
      data: pod,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

exports.getPODByJob = async (req, res) => {
  try {
    const pod = await ProofOfDelivery.findOne({
      jobId: req.params.jobId,
    });

    if (!pod) {
      return res.status(404).json({
        success: false,
        message: "Proof of Delivery not found",
      });
    }

    res.json({
      success: true,
      data: pod,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};