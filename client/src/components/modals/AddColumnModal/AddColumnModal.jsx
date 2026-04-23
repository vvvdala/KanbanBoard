import { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../Modal/Modal";
import ColorPicker from "../../ui/ColorPicker/ColorPicker";
import styles from "./AddColumnModal.module.css";

const AddColumnModal = ({
  isOpen,
  onClose,
  boardStore,
  boardId,
  socketRef,
}) => {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#f4f5f7");

  const handleAddColumn = async () => {
    try {
      const newColumn = await boardStore.createColumn(boardId, title, color);
      socketRef.current.emit("column:create", { newColumn, boardId });
      toast.success("The column was created!");
      setTitle("");
      setColor("#f4f5f7");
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
      handleRequest={handleAddColumn}
    >
      <input
        className={styles.titleInput}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Column title"
      />
      <ColorPicker value={color} onChange={setColor} />
    </Modal>
  );
};

export default AddColumnModal;
