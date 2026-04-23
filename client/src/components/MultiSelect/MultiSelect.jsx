import Select from "react-select";

function MultiSelect({ values = [], selectedValues, setSelectedValues }) {
  const options = values.map((v) => ({
    value: v.Id || v.Value,
    label: v.Username || v.Name,
  }));

  return (
    <>
      <div>
        <Select
          options={options}
          isMulti
          placeholder="Invite members..."
          value={options.filter((o) => selectedValues.includes(o.value))}
          onChange={(selected) =>
            setSelectedValues(selected ? selected.map((s) => s.value) : [])
          }
        />
      </div>
    </>
  );
}

export default MultiSelect;
