import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableCard from "../SortableCard/SortableCard";
import { EditIcon } from "../ui/icons/EditIcon";
import { DeleteIcon } from "../ui/icons/DeleteIcon";
import { PlusIcon } from "../ui/icons/PlusIcon";
import styles from "./Column.module.css";
import { useMemo } from "react";

const Column = ({
  column,
  onAddCard,
  onEditCard,
  onDeleteCard,
  onDeleteColumn,
  onEditColumn,
}) => {
  const { setNodeRef } = useDroppable({ id: `column-${column.Id}` });
  const items = useMemo(
    () => column.cards.map((card) => `card-${card.Id}`),
    [column.cards],
  );

  return (
    <div ref={setNodeRef} className={styles.column}>
      <div className={styles.columnHeader}>
        <div className={styles.columnHeaderLeft}>
          <div
            className={styles.columnDot}
            style={{ background: column.Color || "var (--text-muted)" }}
          />
          <span className={styles.columnTitle}>{column.Title}</span>
          <span className={styles.cardCount}>{column.cards.length}</span>
        </div>
        <div className={styles.columnActions}>
          <button
            className={styles.actionBtn}
            onClick={() => onEditColumn(column)}
            title="Edit column"
          >
            <EditIcon size={16} color="#185FA5" />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
            onClick={() => onDeleteColumn(column.Id)}
            title="Delete column"
          >
            <DeleteIcon size={16} color="#A32D2D" />
          </button>
        </div>
      </div>
      <div className={styles.cardList}>
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          {column.cards.map((card) => (
            <SortableCard
              key={card.Id}
              item={card}
              onEditCard={onEditCard}
              onDeleteCard={onDeleteCard}
            />
          ))}
        </SortableContext>
      </div>
      <button
        className={styles.addCardBtn}
        onClick={() => onAddCard(column.Id)}
      >
        <span className={styles.addCardIcon}>
          <PlusIcon size={16} />
        </span>
        Add card
      </button>
    </div>
  );
};

export default Column;
