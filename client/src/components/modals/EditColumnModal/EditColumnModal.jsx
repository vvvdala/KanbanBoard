import Modal from "../Modal/Modal";
import ColorPicker from "../../ui/ColorPicker/ColorPicker";
import { toast } from "react-toastify";
import styles from "./EditColumnModal.module.css";

const EditColumnModal = ({
  isOpen,
  onClose,
  boardStore,
  socketRef,
  columnId,
  setColumnId,
  boardId,
  columnTitle,
  setColumnTitle,
  columnColor,
  setColumnColor,
}) => {
  const handleEditColumn = async () => {
    try {
      const editedColumn = await boardStore.editColumn(
        columnId,
        columnTitle,
        columnColor,
      );
      socketRef.current.emit("column:edit", { editedColumn, boardId });
      toast.success("The column was edited!");
      setColumnTitle("");
      setColumnColor("#f4f5f7");
      setColumnId(null);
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
      handleRequest={handleEditColumn}
    >
      <input
        type="text"
        className={styles.titleInput}
        value={columnTitle}
        onChange={(e) => setColumnTitle(e.target.value)}
        placeholder="Column title"
      />
      <ColorPicker value={columnColor} onChange={setColumnColor} />
    </Modal>
  );
};

export default EditColumnModal;
