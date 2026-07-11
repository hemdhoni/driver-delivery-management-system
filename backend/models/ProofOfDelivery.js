const mongoose = require("mongoose");

const podSchema = new mongoose.Schema(
    {
        jobId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "DeliveryJob"
        },

        customerSignature: String,

        deliveryPhotoUrl: String,

        remarks: String
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("ProofOfDelivery", podSchema);