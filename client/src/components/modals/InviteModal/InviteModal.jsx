import { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../Modal/Modal";
import SingleSelect from "../../SingleSelect/SingleSelect";
import styles from "./InviteModal.module.css";

const roles = [
  { Id: 1, Name: "editor" },
  { Id: 2, Name: "viewer" },
];

const InviteModal = ({ isOpen, onClose, boardStore, boardId }) => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [link, setLink] = useState("");

  const handleCreateLink = async () => {
    try {
      const role = roles.find((r) => r.Id === selectedRole.Id);
      const data = await boardStore.createLink(boardId, role);
      const fullLink = `${window.location.origin}/invite/${data.Token}`;
      setLink(fullLink);
      toast.success("The link was created!");
    } catch (error) {
      toast.error("Something went wrong!:(");
      console.log(error);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(link);
    toast.success("The link was copied!");
  };

  const handleClose = () => {
    setLink("");
    setSelectedRole(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} showFooter={false}>
      <p className={styles.title}>Choose role</p>
      <SingleSelect
        values={roles}
        selectedValue={selectedRole}
        setSelectedValue={setSelectedRole}
      />
      <button className={styles.actionBtn} onClick={handleCreateLink}>
        Create Link
      </button>
      {link && (
        <div className={styles.linkBox}>
          <input className={styles.linkInput} value={link} readOnly />
          <button className={styles.copyBtn} onClick={handleCopy}>
            Copy
          </button>
        </div>
      )}
    </Modal>
  );
};

export default InviteModal;
