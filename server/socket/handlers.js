import { cardRepository } from "../db/repository.js";

export function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log("client connected: ", socket.id);
    socket.on("board:join", (boardId) => {
      socket.join(`board:${boardId}`);
      console.log(`socket ${socket.id} joined board:${boardId}`);
    });
    socket.on(
      "card:move",
      async ({ cardId, toColumnId, boardId, newPosition }) => {
        console.log("card:move received", {
          cardId,
          toColumnId,
          boardId,
          newPosition,
        });
        await cardRepository.moveCard(cardId, toColumnId, newPosition);
        socket
          .to(`board:${boardId}`)
          .emit("card:moved", { cardId, toColumnId, newPosition });
      },
    );
    socket.on("column:create", async ({ newColumn, boardId }) => {
      socket.to(`board:${boardId}`).emit("column:created", newColumn);
    });
    socket.on("card:create", async ({ newCard, boardId }) => {
      socket.to(`board:${boardId}`).emit("card:created", newCard);
    });
    socket.on("card:delete", async ({ cardId, boardId }) => {
      socket.to(`board:${boardId}`).emit("card:deleted", { cardId });
    });
    socket.on("column:delete", async ({ columnId, boardId }) => {
      socket.to(`board:${boardId}`).emit("column:deleted", { columnId });
    });
    socket.on("label:toBoardAdd", async ({ boardId, newLabel }) => {
      socket.to(`board:${boardId}`).emit("label:toBoardAdded", newLabel);
    });
    socket.on("label:edit", async ({ boardId, labelId, newLabel }) => {
      socket.to(`board:${boardId}`).emit("label:edited", { labelId, newLabel });
    });
    socket.on("label:delete", async ({ boardId, labelId }) => {
      socket.to(`board:${boardId}`).emit("label:deleted", { labelId });
    });
    socket.on("label:toCardAction", async ({ boardId, cardId, labels }) => {
      console.log("received data: ", { boardId, cardId, labels });
      socket
        .to(`board:${boardId}`)
        .emit("label:toCardActioned", { cardId, labels });
    });
    socket.on("disconnect", () => {
      console.log("client disconnected: ", socket.id);
    });
  });
}
