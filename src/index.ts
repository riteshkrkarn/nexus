import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

let allSockets = new Map<WebSocket, string>();

console.log("WebSocket server started on ws://localhost:8080");

//event handler for new connections
wss.on("connection", (socket: WebSocket) => {
  //Joining a room
  socket.on("message", (data) => {
    const parsedData = JSON.parse(data.toString());
    if (parsedData.type === "join") {
      const roomId = parsedData.payload.roomId;
      allSockets.set(socket, roomId);
      console.log(`Socket ${socket} joined room: ${roomId}`);
    }

    if (parsedData.type === "chat") {
      console.log(
        `Socket ${socket} wants to ${
          parsedData.payload.type
        } in room: ${allSockets.get(socket)}`
      );
      //Broadcast message to all users in the same room
      const currentUserRoomId = allSockets.get(socket);
      allSockets.forEach((roomId, ws) => {
        if (roomId === currentUserRoomId && ws !== socket) {
          ws.send(`${socket} sended: ${parsedData.payload.message}`);
        }
      });
    }
  });

  socket.on("close", () => {
    allSockets.delete(socket);
    console.log(`Socket disconnected. Current connections: ${allSockets.size}`);
  });
});
