// models/DeviceData.js
const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  deviceId: String,
  level: Number,
  temperature: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("DeviceData", schema);