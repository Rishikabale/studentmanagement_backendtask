module.exports = (io) => {
  console.log("✅ Socket Loaded");

  io.engine.on("connection_error", (err) => {
    console.log("Engine Error:", err);
  });

  io.use((socket, next) => {
    console.log("Handshake Received");
    console.log(socket.handshake.auth);

    next();
  });

  io.on("connection", (socket) => {
    console.log("Connected");
  });
};
const { io } = require("socket.io-client");

const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  auth: {
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNjM1OTc4NTViMGMxMDg2YmY4NDM4MSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc4NDg5OTY4NCwiZXhwIjoxNzg0OTg2MDg0fQ.4DgHs8IxLvIgA_zkRoXG1iq5-1uu7Ca1elVs2SRijyo",
  },
});

socket.on("connect", () => {
  console.log("✅ Connected");
});

socket.on("connect_error", (err) => {
  console.log("❌", err.message);
});

