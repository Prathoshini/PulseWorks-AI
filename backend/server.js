import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";

import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Attach Socket.IO to the HTTP server
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true
  }
});

// Check JWT before allowing connection
io.use(socketAuth);

// When frontend connects
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // When frontend disconnects
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// Start backend
async function startServer() {
  await connectDB();

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
