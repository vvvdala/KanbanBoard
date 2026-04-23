import { observer } from "mobx-react-lite";
import { Context } from "../../../main";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../../../components/modals/Modal/Modal";
import { DeleteIcon } from "../../../components/ui/icons/DeleteIcon";
import { EditIcon } from "../../../components/ui/icons/EditIcon";
import { toast } from "react-toastify";
import defaultAvatar from "../../../assets/default-avatar-icon.jpg";
import styles from "./Dashboard.module.css";

const Dashboard = observer(() => {
  const { boardStore, authStore } = useContext(Context);
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingBoardId, setEditingBoardId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [title, setTitle] = useState("");

  const navigate = useNavigate();

  const user = authStore.user;

  useEffect(() => {
    boardStore.fetchUserBoards();
  }, []);

  const handleAddBoard = async () => {
    try {
      await boardStore.createBoard(title);
      toast.success("Board's successfully created.");
    } catch (error) {
      console.log(error.response?.data?.message || error);
      toast.error("Something went wrong :(");
    }
  };

  const handleEditBoard = async (boardId) => {
    try {
      await boardStore.editBoard(editTitle, boardId);
      toast.success("Board's successfully edited.");
      setEditingBoardId(null);
      setEditTitle("");
    } catch (error) {
      console.log(error.response?.data?.message || error);
      toast.error("Something went wrong :(");
    }
  };

  const handleDeleteBoard = async (boardId) => {
    try {
      await boardStore.deleteItem(boardId, "board");
      toast.success("Board's successfully deleted.");
    } catch (error) {
      console.log(error.response?.data?.message || error);
      toast.error("Something went wrong :(");
    }
  };

  if (boardStore.isLoading) {
    <p>Loading...</p>;
  }

  const boardCount = boardStore.userBoards.length;

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.logo}>Boards</span>
        </div>
        <div
          className={styles.avatarWrapper}
          onClick={() => navigate("/profile")}
        >
          <img
            className={styles.avatar}
            src={user.avatar ?? defaultAvatar}
            alt={user.username}
          />
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.topRow}>
          <div>
            <h1 className={styles.pageTitle}>My boards</h1>
            <p className={styles.boardCount}>
              {boardCount > 0
                ? `${boardCount} board${boardCount !== 1 ? "s" : ""}`
                : "No boards yet"}
            </p>
          </div>
          <button className={styles.addBtn} onClick={() => setModalOpen(true)}>
            <span className={styles.addBtnIcon}>+</span>
            New board
          </button>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          showFooter={true}
          handleRequest={handleAddBoard}
        >
          <input
            className={styles.modalInput}
            type="text"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Modal>

        {boardCount > 0 ? (
          <div className={styles.grid}>
            {boardStore.userBoards.map((board) => {
              const isOwner =
                Number(board.Owner_Id) === Number(authStore.user.id);

              return (
                <div
                  className={styles.card}
                  key={board.Id}
                  onClick={() => navigate(`/board/${board.Id}`)}
                >
                  {editingBoardId !== board.Id && (
                    <div className={styles.btnActions}>
                      <button
                        className={styles.iconBtn}
                        title="Edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingBoardId(board.Id);
                          setEditTitle(board.Title);
                        }}
                      >
                        <EditIcon size={16} color="#185FA5" />
                      </button>
                      {isOwner && (
                        <button
                          className={`${styles.iconBtn} ${styles.iconBtnDanger}`}
                          title="Delete"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteBoard(board.Id);
                          }}
                        >
                          <DeleteIcon size={16} color="#A32D2D" />
                        </button>
                      )}
                    </div>
                  )}

                  {editingBoardId === board.Id ? (
                    <div
                      className={styles.editRow}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        className={styles.editInput}
                        type="text"
                        placeholder="Enter title..."
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleEditBoard(board.Id);
                          if (e.key === "Escape") {
                            setEditingBoardId(null);
                            setEditTitle("");
                          }
                        }}
                      />
                      <button
                        className={styles.editOkBtn}
                        onClick={() => handleEditBoard(board.Id)}
                      >
                        Save
                      </button>
                      <button
                        className={styles.editCancelBtn}
                        onClick={() => {
                          setEditingBoardId(null);
                          setEditTitle("");
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className={styles.cardTitle}>{board.Title}</p>
                      <p className={styles.cardMeta}>
                        {isOwner ? "Owner" : "Member"}
                      </p>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>◫</div>
            <p className={styles.emptyText}>No boards yet</p>
            <p className={styles.emptyHint}>
              Create your first board to get started
            </p>
          </div>
        )}
      </main>
    </div>
  );
});

export default Dashboard;
