const selectStyles = {
  control: (base, state) => ({
    ...base,
    background: "var(--bg-page)",
    border: `0.5px solid ${state.isFocused ? "#185FA5" : "var(--border)"}`,
    borderRadius: "8px",
    boxShadow: "none",
    padding: "0 10px",
    cursor: "pointer",
    "&:hover": {
      borderColor: "var(--color-accent)",
    },
  }),
  menu: (base) => ({
    ...base,
    background: "var(--bg-card)",
    border: "0.5px solid var(--border)",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
  }),
  menuList: (base) => ({
    ...base,
    padding: "4px",
  }),
  option: (base, state) => ({
    ...base,
    background: state.isSelected
      ? "var(--bg-column)"
      : state.isFocused
        ? "var(--bg-column)"
        : "transparent",
    color: "var(--text-primary)",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    padding: "8px 10px",
  }),
  singleValue: (base) => ({
    ...base,
    color: "var(--text-primary)",
    fontSize: "14px",
  }),
  placeholder: (base) => ({
    ...base,
    color: "var(--color-muted)",
    fontSize: "14px",
  }),
  input: (base) => ({
    ...base,
    color: "var(--text-primary)",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "var(--text-muted)",
    "&:hover": { color: "var(--text-primary)" },
  }),
};

export default selectStyles;
