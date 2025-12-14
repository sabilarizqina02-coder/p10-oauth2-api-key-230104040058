// models/ApiKey.js
const mongoose = require("mongoose");

const apiKeySchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      minlength: 20, // Panjang kunci minimal, simulasi sederhana
    },
    owner: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "revoked"],
      default: "active",
    },
    rateLimit: {
      type: Number, // Jumlah request per waktu (simulasi)
      default: 1000,
    },
  },
  { timestamps: true }
);

const ApiKey = mongoose.model("ApiKey", apiKeySchema);
module.exports = ApiKey;
