// app.js
require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");

const connectDB = require("./config/database");
const errorHandler = require("./middleware/errorHandler");
const allRoutes = require("./routes/allRoutes");

//  Create app
const app = express();

//  Create HTTP server (required for socket)
const server = http.createServer(app);

//  Setup Socket.IO
const { Server } = require("socket.io");
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

// Make io available in routes
app.set("io", io);

//  Socket connection
io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("🔴 Client disconnected:", socket.id);
  });
});

//  Middleware
app.use(cors());
app.use(express.json());

// Optional CORS headers (you already had this)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, HEAD, OPTIONS, POST, PUT, DELETE",
  );
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization",
  );
  next();
});

//  Connect DB
connectDB();

//  Routes
app.use("/pgc-api", allRoutes);

//  Health Check Route
app.get("/", (req, res) => {
  res.json({
    message: "API SERVER is running ",
    version: "1.0",
  });
});

//  404 Handler
app.use((req, res) => {
  res.status(404).json({
    message: "Your requested API not found",
  });
});

//  Error Handler
app.use(errorHandler);

//  Start Server
const port = process.env.PORT || 5000;

server.listen(port, "0.0.0.0", () => {
  console.log(` Server running on port: ${port}`);
});
