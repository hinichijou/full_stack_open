import RadioInput from "./RadioInput";
import Span from "./Span";

interface RadioInputGroupProps {
  e: string[] | number[];
  name: string;
  currentValue: string | undefined;
  setValue: (value: string | number) => void;
}

const RadioInputGroup = ({
  e,
  name,
  currentValue,
  setValue,
}: RadioInputGroupProps) => (
  <div>
    <Span text={name} minWidth={50} />
    {e.map((e) => (
      <RadioInput
        type={"radio"}
        value={e.toString()}
        name={name}
        key={e.toString()}
        checked={e === currentValue}
        handleChange={() => setValue(e)}
      />
    ))}
  </div>
);

export default RadioInputGroup;
