import { TextField } from "@mui/material";

interface Props<T> {
  header: string;
  type: React.HTMLInputTypeAttribute;
  value: T | undefined;
  name: string;
  handleChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  required?: boolean;
}
// 5.16: aria-label works but not sure if it is a good solution. At least this is a clear way of naming the component, all other ways for
// getting the component reference for tests seemed either unrecommended or requiring too much assumptions
const Input = <T,>({
  header,
  type,
  value,
  name,
  handleChange,
  required = false,
}: Props<T>) => (
  <TextField
    label={header}
    aria-label={name}
    type={type}
    value={value}
    name={name}
    onChange={handleChange}
    required={required}
    key={name}
  />
);

export default Input;
