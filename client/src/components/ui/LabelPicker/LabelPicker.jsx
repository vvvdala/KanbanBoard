import styles from "./LabelPicker.module.css";

const LabelPicker = ({ labels, selectedLabels, onChange }) => {
  const toggleLabel = (label) => {
    const isSelected = selectedLabels.some((l) => l.Id === label.Id);

    if (isSelected) {
      onChange(selectedLabels.filter((l) => l.Id !== label.Id));
    } else {
      onChange([...selectedLabels, label]);
    }
  };

  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>Labels</p>

      <div className={styles.labelList}>
        {labels.map((label) => {
          const isSelected = selectedLabels.some(
            (l) => l.Id === label.Id
          );

          return (
            <div
              key={label.Id}
              className={`${styles.item} ${
                isSelected ? styles.active : ""
              }`}
              onClick={() => toggleLabel(label)}
              style={{
                background: isSelected ? label.Color : "var(--bg-column)",
                color: isSelected ? "#fff" : "var(--text-primary)",
              }}
            >
              {label.Name}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LabelPicker;