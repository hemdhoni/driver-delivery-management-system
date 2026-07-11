const mongoose = require("mongoose");

const deliveryJobSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },

    customerAddress: {
      type: String,
      required: true,
    },

    customerContactNumber: {
      type: String,
      required: true,
    },

    deliveryDate: {
      type: Date,
      required: true,
    },

    deliveryStatus: {
      type: String,
      enum: ["Pending", "Started", "Delivered", "Failed"],
      default: "Pending",
    },

    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DeliveryJob", deliveryJobSchema);