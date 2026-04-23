import { observer } from "mobx-react-lite";
import { toast } from "react-toastify";
import Modal from "../Modal/Modal";
import LabelPicker from "../../ui/LabelPicker/LabelPicker";
import styles from "./AddEditCardModal.module.css";

const AddEditCardModal = observer(
  ({
    isOpen,
    onClose,
    boardStore,
    socketRef,
    boardId,
    activeColumnId,
    editingCard,
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    dueDate,
    setDueDate,
    cardLabels,
    setCardLabels,
  }) => {
    const handleAddEditCard = async () => {
      try {
        let card;
        if (editingCard) {
          card = await boardStore.editCard(
            editingCard.Id,
            cardTitle,
            cardDescription,
            dueDate,
          );
          toast.success("Card edited!");
          socketRef.current.emit("card:edit", { editedCard: card, boardId });
        } else {
          card = await boardStore.createCard(
            activeColumnId,
            cardTitle,
            cardDescription,
            dueDate,
          );
          toast.success("Card created!");
          socketRef.current.emit("card:create", { newCard: card, boardId });
        }

        const cardId = editingCard ? editingCard.Id : card.Id;

        const updatedLabels = await boardStore.setLabelsForCard(
          cardLabels.map((l) => Number(l.Id)),
          cardId,
        );

        socketRef.current.emit("label:toCardAction", {
          boardId,
          cardId: card.Id,
          labels: updatedLabels,
        });

        setCardTitle("");
        setCardDescription("");
        setDueDate("");
        setCardLabels([]);
        onClose();
      } catch (error) {
        console.log(error.response?.data?.message || error);
        toast.error("Something went wrong!:(");
      }
    };

    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        showFooter={true}
        handleRequest={handleAddEditCard}
      >
        <input
          type="text"
          className={styles.input}
          value={cardTitle}
          onChange={(e) => setCardTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          value={cardDescription}
          className={styles.textarea}
          onChange={(e) => setCardDescription(e.target.value)}
          placeholder="Description"
        />
        <input
          type="date"
          className={styles.input}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <LabelPicker
          labels={boardStore.board.labels || []}
          selectedLabels={cardLabels}
          onChange={setCardLabels}
        />

        {/* <div>
          <p>Labels:</p>
          {boardStore.board.labels?.map((label) => {
            const selected = cardLabels.some((l) => l.Id === label.Id);
            return (
              <label key={label.Id}>
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setCardLabels([...cardLabels, label]);
                    } else {
                      setCardLabels(
                        cardLabels.filter((l) => l.Id !== label.Id),
                      );
                    }
                  }}
                />
                {label.Name}
              </label>
            );
          })}
        </div> */}
      </Modal>
    );
  },
);

export default AddEditCardModal;
