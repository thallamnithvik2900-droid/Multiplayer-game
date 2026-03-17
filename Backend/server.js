require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const authRoutes = require("./routes/auth");
const gameSocket = require("./sockets/gameSocket");

const app = express();
app.use(cors());
app.use(express.json());

// REST API
app.use("/api/auth", authRoutes);

// create server
const server = http.createServer(app);

// socket setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173"
  }
});

// use socket logic
gameSocket(io);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});