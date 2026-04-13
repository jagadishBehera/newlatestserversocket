// routes/iotRoutes.js
const express = require("express");
const router = express.Router();
const DeviceData = require("../model/DeviceData1");

router.post("/data", async (req, res) => {
  try {
    const data = await DeviceData.create(req.body);

    //  SEND REALTIME DATA
    const io = req.app.get("io");
    io.emit("iot-data", data);

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/latest", async (req, res) => {
  const data = await DeviceData.findOne().sort({ createdAt: -1 });
  res.json(data);
});

module.exports = router;
