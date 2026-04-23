import Select from "react-select";
import selectStyles from "../../styles/singleSelectStyle";

function SingleSelect({ values = [], selectedValue, setSelectedValue }) {
  const options = values.map((v) => ({
    value: v.Id || v.Value,
    label: v.Name,
  }));

  return (
    <>
      <div>
        <Select
          styles={selectStyles}
          options={options}
          value={options.find((o) => o.value === selectedValue || null)}
          onChange={(selected) => setSelectedValue(selected?.value || null)}
        />
      </div>
    </>
  );
}

export default SingleSelect;
