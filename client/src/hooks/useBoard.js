import { useRef } from "react";
import { useEffect } from "react";
import { io } from "socket.io-client";
import { API_URL } from "../http";

const SOCKET_URL = API_URL.replace("/api", "");

export function useBoard(boardId, boardStore) {
  const socketRef = useRef(null);
  const boardStoreRef = useRef(boardStore);

  useEffect(() => {
    boardStoreRef.current = boardStore;
  });

  useEffect(() => {
    socketRef.current = io(SOCKET_URL);
    socketRef.current.emit("board:join", boardId);

    socketRef.current.on(
      "card:moved",
      ({ cardId, toColumnId, newPosition }) => {
        const store = boardStoreRef.current;
        const allCards = store.board.columns.flatMap((c) => c.cards);
        const movedCard = allCards.find((c) => c.Id === cardId);
        if (!movedCard) return;

        const updatedColumns = store.board.columns.map((col) => {
          const cards = col.cards.filter((c) => c.Id !== cardId);
          if (col.Id === toColumnId) {
            const updated = { ...movedCard, Position: newPosition };
            return {
              ...col,
              cards: [...cards, updated].sort((a, b) =>
                a.Position > b.Position ? 1 : -1,
              ),
            };
          }
          return { ...col, cards };
        });

        store.setBoard({ ...store.board, columns: updatedColumns });
      },
    );

    socketRef.current.on("card:created", (card) => {
      const store = boardStoreRef.current;
      const updatedColumns = store.board.columns.map((col) => {
        if (col.Id === card.Column_Id) {
          return {
            ...col,
            cards: [...col.cards, card].sort((a, b) =>
              a.Position > b.Position ? 1 : -1,
            ),
          };
        }
        return col;
      });
      store.setBoard({ ...store.board, columns: updatedColumns });
    });

    socketRef.current.on("card:deleted", ({ cardId }) => {
      const store = boardStoreRef.current;
      const updatedColumns = store.board.columns.map((col) => {
        return {
          ...col,
          cards: col.cards
            .filter((c) => c.Id !== cardId)
            .sort((a, b) => (a.Position > b.Position ? 1 : -1)),
        };
      });
      store.setBoard({ ...store.board, columns: updatedColumns });
    });

    socketRef.current.on("column:created", (column) => {
      const store = boardStoreRef.current;
      const newColumn = {
        ...column,
        cards: column.cards ?? [],
      };
      const updatedColumns = [...store.board.columns, newColumn].sort((a, b) =>
        a.Position > b.Position ? 1 : -1,
      );
      store.setBoard({ ...store.board, columns: updatedColumns });
    });

    socketRef.current.on("column:deleted", ({ columnId }) => {
      const store = boardStoreRef.current;
      const updatedColumns = store.board.columns
        .filter((col) => col.Id !== columnId)
        .sort((a, b) => (a.Position > b.Position ? 1 : -1));
      store.setBoard({ ...store.board, columns: updatedColumns });
    });

    socketRef.current.on("label:toBoardAdded", (label) => {
      const store = boardStoreRef.current;
      store.setBoard({
        ...store.board,
        labels: [...(store.board.labels || []), label],
      });
    });

    socketRef.current.on("label:toCardActioned", ({ cardId, labels }) => {
      const store = boardStoreRef.current;
      store.setBoard({
        ...store.board,
        columns: store.board.columns.map((col) => ({
          ...col,
          cards: col.cards.map((card) =>
            card.Id === cardId
              ? {
                  ...card,
                  labels: labels,
                }
              : card,
          ),
        })),
      });
    });

    socketRef.current.on("label:edited", ({ labelId, newLabel }) => {
      const store = boardStoreRef.current;
      store.setBoard({
        ...store.board,
        labels: (store.board.labels || []).map((label) =>
          label.Id === labelId ? newLabel : label,
        ),
      });
    });

    socketRef.current.on("label:deleted", ({ labelId }) => {
      const store = boardStoreRef.current;
      store.setBoard({
        ...store.board,
        labels: (store.board.labels || []).filter(
          (label) => label.Id !== labelId,
        ),
      });
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, [boardId]);

  return socketRef;
}
