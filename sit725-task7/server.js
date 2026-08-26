const express = require("express");
const app = express();

const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let usersOnline = 0;

io.on("connection", (socket) => {
    console.log("User Connected");

    usersOnline++;
    io.emit("userCount", usersOnline);

    socket.on("feedback", (message) => {
        io.emit("newFeedback", message);
    });

    socket.on("disconnect", () => {
        usersOnline--;
        io.emit("userCount", usersOnline);
    });
});

http.listen(3000, () => {
    console.log("Server running on port 3000");
});