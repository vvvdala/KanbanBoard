import { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../Modal/Modal";
import ColorPicker from "../../ui/ColorPicker/ColorPicker";
import styles from "./LabelsModal.module.css";
import { DeleteIcon } from "../../ui/icons/DeleteIcon";
import { EditIcon } from "../../ui/icons/EditIcon";

const LabelsModal = ({ isOpen, onClose, boardStore, boardId, socketRef }) => {
  const [labelName, setLabelName] = useState("");
  const [labelColor, setLabelColor] = useState("#f4f5f7");
  const [editLabelId, setEditLabelId] = useState(null);
  const [editLabelName, setEditLabelName] = useState("");
  const [editLabelColor, setEditLabelColor] = useState("");

  const handleAddLabelToBoard = async () => {
    try {
      if (labelName === "") {
        toast.info("Enter the label name");
        return;
      }
      const newLabel = await boardStore.addLabelToBoard(
        boardId,
        labelName,
        labelColor,
      );
      toast.success("Label added to board!");
      socketRef.current.emit("label:toBoardAdd", { boardId, newLabel });
      setLabelName("");
      setLabelColor("#f4f5f7");
    } catch (error) {
      console.log(error.response?.data?.message || error);
      toast.error("Something went wrong!:(");
    }
  };

  const handleOpenEditLabel = (label) => {
    setEditLabelId(label.Id);
    setEditLabelName(label.Name);
    setEditLabelColor(label.Color);
  };

  const handleEditLabel = async () => {
    try {
      const newLabel = await boardStore.editLabel(
        editLabelId,
        editLabelName,
        editLabelColor,
      );
      toast.success("Label was edited!");
      socketRef.current.emit("label:edit", {
        boardId,
        labelId: editLabelId,
        newLabel,
      });
      setEditLabelName("");
      setEditLabelColor("");
      setEditLabelId(null);
    } catch (error) {
      console.log(error.response?.data?.message || error);
      toast.error("Something went wrong!:(");
    }
  };

  const handleDeleteLabel = async (labelId) => {
    try {
      await boardStore.deleteItem(labelId, "label");
      toast.success("Label was deleted!");
      socketRef.current.emit("label:delete", { boardId, labelId });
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
      handleRequest={handleAddLabelToBoard}
    >
      <div className={styles.labelsList}>
        {boardStore.board?.labels?.map((label) => (
          <div key={label.Id} className={styles.labelBox}>
            {editLabelId === label.Id ? (
              <div className={styles.editWrapper}>
                <input
                  type="text"
                  className={styles.input}
                  value={editLabelName}
                  onChange={(e) => setEditLabelName(e.target.value)}
                  placeholder="Title"
                />
                <ColorPicker
                  value={editLabelColor}
                  onChange={setEditLabelColor}
                />
                <div className={styles.editBtns}>
                  <button className={styles.editBtn} onClick={handleEditLabel}>
                    Edit
                  </button>
                  <button
                    className={styles.cancelBtn}
                    onClick={() => setEditLabelId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={styles.item}
                style={{ background: label.Color, color: "#fff" }}
              >
                {label.Name}
              </div>
            )}
            {editLabelId !== label.Id && (
              <div className={styles.actionBtns}>
                <button
                  className={styles.iconBtn}
                  onClick={() => handleOpenEditLabel(label)}
                >
                  <EditIcon size={16} color="#185FA5" />
                </button>
                <button
                  className={styles.iconBtn}
                  onClick={() => handleDeleteLabel(label.Id)}
                >
                  <DeleteIcon size={16} color="#A32D2D" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <input
        type="text"
        className={styles.input}
        value={labelName}
        onChange={(e) => setLabelName(e.target.value)}
        placeholder="Title"
      />
      <ColorPicker value={labelColor} onChange={setLabelColor} />
    </Modal>
  );
};

export default LabelsModal;
