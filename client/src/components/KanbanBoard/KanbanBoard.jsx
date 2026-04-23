import { DndContext, closestCorners } from "@dnd-kit/core";
import Column from "../Column/Column";
import styles from "./KanbanBoard.module.css";
import { useContext, useMemo, useState } from "react";
import AddEditCardModal from "../modals/AddEditCardModal/AddEditCardModal";
import AddColumnModal from "../modals/AddColumnModal/AddColumnModal";
import InviteModal from "../modals/InviteModal/InviteModal";
import LabelsModal from "../modals/LabelsModal/LabelsModal";
import EditColumnModal from "../modals/EditColumnModal/EditColumnModal";
import { LabelIcon } from "../ui/icons/LabelIcon";
import { UserIcon } from "../ui/icons/UserIcon";
import { PlusIcon } from "../ui/icons/PlusIcon";
import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { toast } from "react-toastify";
import Layout from "../layout/Layout";

const KanbanBoard = observer(
  ({ columns, handleDragEnd, boardId, socketRef }) => {
    const { boardStore } = useContext(Context);

    const [isInviteOpen, setInviteOpen] = useState(false);
    const [isAddColumnOpen, setAddColumnOpen] = useState(false);
    const [isAddCardOpen, setAddCardOpen] = useState(false);
    const [isAddLabelOpen, setAddLabelOpen] = useState(false);
    const [isEditColumnOpen, setEditColumnOpen] = useState(false);

    const [activeColumnId, setActiveColumnId] = useState(null);
    const [editingCard, setEditingCard] = useState(null);
    const [cardTitle, setCardTitle] = useState("");
    const [cardDescription, setCardDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [cardLabels, setCardLabels] = useState([]);
    const [originalLabels, setOriginalLabels] = useState([]);
    const [columnTitle, setColumnTitle] = useState("");
    const [columnColor, setColumnColor] = useState("#f4f5f7");
    const [editingColumnId, setEditingColumnId] = useState(null);

    const memoizedColumns = useMemo(() => columns, [columns]);

    const handleOpenAddCard = (columnId) => {
      setActiveColumnId(columnId);
      setCardTitle("");
      setCardDescription("");
      setDueDate("");
      setCardLabels([]);
      setOriginalLabels([]);
      setEditingCard(null);
      setAddCardOpen(true);
    };

    const handleOpenEditCard = (card) => {
      setEditingCard(card);
      setCardTitle(card.Title);
      setCardDescription(card.Description);
      setDueDate(card.Due_Date);
      setCardLabels(card.labels || []);
      setOriginalLabels(card.labels || []);
      setAddCardOpen(true);
    };

    const handleOpenEditColumn = (column) => {
      setEditingColumnId(column.Id);
      setColumnTitle(column.Title);
      setColumnColor(column.Color);
      setEditColumnOpen(true);
    };

    const handleDeleteCard = async (cardId) => {
      try {
        await boardStore.deleteItem(cardId, "card");
        toast.success("Card deleted!");
        socketRef.current.emit("card:delete", { cardId, boardId });
      } catch (error) {
        console.log(error.response?.data?.message || error);
        toast.error("Something went wrong!:(");
      }
    };

    const handleDeleteColumn = async (columnId) => {
      try {
        await boardStore.deleteItem(columnId, "column");
        toast.success("Column deleted!");
        socketRef.current.emit("column:delete", { columnId, boardId });
      } catch (error) {
        console.log(error.response?.data?.message || error);
        toast.error("Something went wrong!:(");
      }
    };

    return (
      <Layout>
        <div className={styles.board}>
          <div className={styles.toolbar}>
            <button
              className={`${styles.toolbarBtn} ${styles.toolbarBtnPrimary}`}
              onClick={() => setAddColumnOpen(true)}
            >
              <PlusIcon size={16} /> Add column
            </button>

            <div className={styles.toolbarDivider} />

            <button
              className={styles.toolbarBtn}
              onClick={() => setAddLabelOpen(true)}
            >
              <LabelIcon size={16} /> Labels
            </button>
            <button
              className={styles.toolbarBtn}
              onClick={() => setInviteOpen(true)}
            >
              <UserIcon size={16} /> Invite
            </button>
          </div>

          <InviteModal
            isOpen={isInviteOpen}
            onClose={() => setInviteOpen(false)}
            boardStore={boardStore}
            boardId={boardId}
          />

          <AddColumnModal
            isOpen={isAddColumnOpen}
            onClose={() => setAddColumnOpen(false)}
            boardStore={boardStore}
            boardId={boardId}
            socketRef={socketRef}
          />

          <EditColumnModal
            isOpen={isEditColumnOpen}
            onClose={() => setEditColumnOpen(false)}
            boardStore={boardStore}
            boardId={boardId}
            socketRef={socketRef}
            columnTitle={columnTitle}
            setColumnTitle={setColumnTitle}
            columnColor={columnColor}
            setColumnColor={setColumnColor}
            columnId={editingColumnId}
            setColumnId={setEditingColumnId}
          />

          <LabelsModal
            isOpen={isAddLabelOpen}
            onClose={() => setAddLabelOpen(false)}
            boardStore={boardStore}
            boardId={boardId}
            socketRef={socketRef}
          />

          <AddEditCardModal
            isOpen={isAddCardOpen}
            onClose={() => setAddCardOpen(false)}
            boardStore={boardStore}
            socketRef={socketRef}
            boardId={boardId}
            activeColumnId={activeColumnId}
            editingCard={editingCard}
            cardTitle={cardTitle}
            setCardTitle={setCardTitle}
            cardDescription={cardDescription}
            setCardDescription={setCardDescription}
            dueDate={dueDate}
            setDueDate={setDueDate}
            cardLabels={cardLabels}
            setCardLabels={setCardLabels}
            originalLabels={originalLabels}
            setOriginalLabels={setOriginalLabels}
          />

          <DndContext
            collisionDetection={closestCorners}
            onDragEnd={handleDragEnd}
          >
            <div className={styles.container}>
              {memoizedColumns?.map((column) => (
                <Column
                  key={column.Id}
                  column={column}
                  onAddCard={handleOpenAddCard}
                  onEditCard={handleOpenEditCard}
                  onDeleteCard={handleDeleteCard}
                  onDeleteColumn={handleDeleteColumn}
                  onEditColumn={handleOpenEditColumn}
                />
              ))}
            </div>
          </DndContext>
        </div>
      </Layout>
    );
  },
);

export default KanbanBoard;
