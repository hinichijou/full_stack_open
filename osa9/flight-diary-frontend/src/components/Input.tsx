import Span from "./Span";

interface InputProps {
  header: string;
  type: string;
  value: string;
  name: string;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

// 5.16: aria-label works but not sure if it is a good solution. At least this is a clear way of naming the component, all other ways for
// getting the component reference for tests seemed either unrecommended or requiring too much assumptions
const Input = ({ header, type, value, name, handleChange }: InputProps) => (
  <div>
    <Span text={header} minWidth={50} />
    <input
      aria-label={name}
      type={type}
      value={value}
      name={name}
      onChange={handleChange}
    />
  </div>
);

export default Input;
