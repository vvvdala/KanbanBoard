import styles from "./ColorPicker.module.css";

const ColorPicker = ({ value, onChange }) => {
  const presetColors = [
    "#F87171",
    "#FBBF24",
    "#34D399",
    "#60A5FA",
    "#A78BFA",
    "#F472B6",
    "#F4F5F7",
  ];

  return (
    <div className={styles.colorBlock}>
      <p className={styles.label}>Color</p>
      <div className={styles.colorGrid}>
        {presetColors.map((c) => (
          <div
            key={c}
            className={`${styles.colorItem} ${value === c ? styles.active : ""}`}
            style={{ background: c }}
            onClick={() => onChange(c)}
          ></div>
        ))}
        <div className={styles.divider} />
        <div className={styles.customColor}>
          <input
            type="color"
            value={value}
            title="Pick the color"
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
