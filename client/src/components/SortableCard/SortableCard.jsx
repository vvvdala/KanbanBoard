import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import styles from "./SortableCard.module.css";
import { EditIcon } from "../ui/icons/EditIcon";
import { DeleteIcon } from "../ui/icons/DeleteIcon";
import { CalendarIcon } from "../ui/icons/CalendarIcon";

function SortableCard({ item, onEditCard, onDeleteCard }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `card-${item.Id}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
    >
      <div className={styles.topRow}>
        <div
          className={styles.dragHandle}
          {...attributes}
          {...listeners}
          title="Drag"
        >
          ⠿
        </div>
        <div className={styles.cardActions}>
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              onEditCard(item);
            }}
          >
            <EditIcon size={16} color="#185FA5" />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
            onClick={(e) => {
              e.stopPropagation();
              onDeleteCard(item.Id);
            }}
          >
            <DeleteIcon size={16} color="#A32D2D" />
          </button>
        </div>
      </div>
      {item.labels?.length > 0 && (
        <div className={styles.labels}>
          {item.labels.map((label) => (
            <span
              key={label.Id}
              className={styles.label}
              style={
                label.Color
                  ? {
                      background: label.Color + "22",
                      color: label.Color + "94",
                    }
                  : {}
              }
            >
              {label.Name}
            </span>
          ))}
        </div>
      )}

      <p className={styles.cardTitle}>{item.Title}</p>
      {item.Description && (
        <p className={styles.cardDescription}>{item.Description}</p>
      )}
      {item.Due_Date && (
        <div className={styles.dueDate}>
          <CalendarIcon size={14} />
          {new Date(item.Due_Date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
          })}
        </div>
      )}
    </div>
  );
}

export default SortableCard;
