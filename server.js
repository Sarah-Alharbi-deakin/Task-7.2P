const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files
app.use(express.static("public"));

// Track room status (simple in-memory data)
let roomStatus = "Available";

io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    // Send current room status to new user
    socket.emit("statusUpdateBroadcast", roomStatus);

    // Listen for status change from client
    socket.on("roomStatusChange", (newStatus) => {
        roomStatus = newStatus;
        console.log("Room status updated to:", newStatus);

        // Broadcast update to all clients
        io.emit("statusUpdateBroadcast", roomStatus);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
