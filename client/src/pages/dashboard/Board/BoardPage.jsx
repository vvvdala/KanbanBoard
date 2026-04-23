import { useParams } from "react-router-dom";
import { useBoard } from "../../../hooks/useBoard";
import { useContext, useEffect } from "react";
import KanbanBoard from "../../../components/KanbanBoard/KanbanBoard";
import { generateKeyBetween } from "fractional-indexing";
import { observer } from "mobx-react-lite";
import { Context } from "../../../main";

const BoardPage = observer(() => {
  const { boardStore } = useContext(Context);
  const { boardId } = useParams();
  const socketRef = useBoard(boardId, boardStore);

  useEffect(() => {
    boardStore.fetchBoard(boardId);
  }, [boardId]);

  if (boardStore.isLoading || !boardStore.board) {
    return <p>Loading...</p>;
  }

  const columns = boardStore.board?.columns ?? [];

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const cardId = Number(active.id.toString().replace("card-", ""));
    const overId = over.id.toString();

    const currentColumns = boardStore.board.columns;

    const sourceColumn = currentColumns.find((col) =>
      col.cards.some((card) => card.Id === cardId),
    );

    const targetColumn = overId.startsWith("column-")
      ? currentColumns.find(
          (col) => col.Id === Number(overId.replace("column-", "")),
        )
      : currentColumns.find((col) =>
          col.cards.some(
            (card) => card.Id === Number(overId.replace("card-", "")),
          ),
        );

    if (!sourceColumn || !targetColumn) return;

    const updatedColumns = currentColumns.map((col) => ({
      ...col,
      cards: [...col.cards],
    }));

    const src = updatedColumns.find((col) => col.Id === sourceColumn.Id);
    const trg = updatedColumns.find((col) => col.Id === targetColumn.Id);

    const cardIndex = src.cards.findIndex((c) => c.Id === cardId);
    const [card] = src.cards.splice(cardIndex, 1);

    const overCardId = overId.startsWith("card-")
      ? Number(overId.replace("card-", ""))
      : null;

    let newIndex = overCardId
      ? trg.cards.findIndex((c) => c.Id === overCardId)
      : trg.cards.length;
    if (newIndex === -1) newIndex = trg.cards.length;

    trg.cards.splice(newIndex, 0, card);

    const prevCard = trg.cards[newIndex - 1];
    const nextCard = trg.cards[newIndex + 1];

    const newPosition = generateKeyBetween(
      prevCard?.Position ?? null,
      nextCard?.Position ?? null,
    );

    card.Position = newPosition;

    boardStore.setBoard({ ...boardStore.board, columns: updatedColumns });

    socketRef.current.emit("card:move", {
      cardId,
      toColumnId: targetColumn.Id,
      boardId,
      newPosition,
    });
  };

  return (
    <KanbanBoard
      columns={columns}
      handleDragEnd={handleDragEnd}
      boardId={boardId}
      socketRef={socketRef}
    />
  );
});

export default BoardPage;
