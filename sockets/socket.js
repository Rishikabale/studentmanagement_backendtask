module.exports = (io) => {

  console.log("✅ Socket Initialized");

  io.use((socket, next) => {

    console.log("🔥 Handshake Received");

    console.log("Auth:", socket.handshake.auth);

    next();
  });

  io.on("connection", (socket) => {
    console.log("Client Connected");
  });

};