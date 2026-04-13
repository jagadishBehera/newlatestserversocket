const express = require("express");
const router = express.Router();
const adminRoutes = require("./adminRoutes");
const userRoutes = require("./userRoutes");
const iotRoutes = require("./iotRoutes");

router.use("/admins", adminRoutes);
router.use("/users", userRoutes);
router.use("/iot", iotRoutes);

module.exports = router;
