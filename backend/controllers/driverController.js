const Driver = require("../models/Driver");
const User = require("../models/User");
const bcrypt = require("bcrypt");

exports.addDriver = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      contactNumber,
      vehicleNumber,
      drivingLicenseNumber,
      status,
    } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "driver",
    });

    const driver = await Driver.create({
      userId: user._id,
      contactNumber,
      vehicleNumber,
      drivingLicenseNumber,
      status,
    });

    res.status(201).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find().populate(
      "userId",
      "name email role"
    );

    res.json({
      success: true,
      data: drivers,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id).populate(
      "userId",
      "name email role"
    );

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    res.json({
      success: true,
      data: driver,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.updateDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    const user = await User.findById(driver.userId);

    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;

    await user.save();

    driver.contactNumber =
      req.body.contactNumber || driver.contactNumber;

    driver.vehicleNumber =
      req.body.vehicleNumber || driver.vehicleNumber;

    driver.drivingLicenseNumber =
      req.body.drivingLicenseNumber || driver.drivingLicenseNumber;

    driver.status = req.body.status || driver.status;

    await driver.save();

    res.json({
      success: true,
      data: driver,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    await User.findByIdAndDelete(driver.userId);

    await Driver.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Driver deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};