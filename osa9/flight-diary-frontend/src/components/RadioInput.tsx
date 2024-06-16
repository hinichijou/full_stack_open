interface RadioInputProps {
  type: string;
  name: string;
  value: string;
  checked: boolean;
  handleChange: () => void;
}

// 5.16: aria-label works but not sure if it is a good solution. At least this is a clear way of naming the component, all other ways for
// getting the component reference for tests seemed either unrecommended or requiring too much assumptions
const RadioInput = ({
  type,
  value,
  name,
  checked,
  handleChange,
}: RadioInputProps) => (
  <>
    <input
      aria-label={name}
      id={name}
      type={type}
      value={value}
      name={name}
      checked={checked}
      onChange={handleChange}
    />
    <label htmlFor={value}>{value}</label>
  </>
);

export default RadioInput;
