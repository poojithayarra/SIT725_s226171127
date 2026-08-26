const socket = io();

socket.on("userCount", (count) => {
    document.getElementById("count").innerText = count;
});

socket.on("newFeedback", (message) => {
    const li = document.createElement("li");
    li.innerText = message;

    document.getElementById("feedbackList")
        .appendChild(li);
});

function sendFeedback() {
    const input = document.getElementById("feedbackInput");

    if (input.value.trim() !== "") {
        socket.emit("feedback", input.value);
        input.value = "";
    }
}