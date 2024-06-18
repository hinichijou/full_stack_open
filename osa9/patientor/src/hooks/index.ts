import { useState } from "react";

interface Props<T> {
  header: string;
  name: string;
  initialValue: T;
  type?: React.HTMLInputTypeAttribute;
  required?: boolean;
}

export interface UseFieldType<T> {
  header: string;
  name: string;
  type: React.HTMLInputTypeAttribute;
  required: boolean;
  value: T | undefined;
  handleChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

export function useField<T>({
  header,
  name,
  initialValue,
  type = "text",
  required = false,
}: Props<T>): UseFieldType<T> {
  const [value, setValue] = useState<T>(initialValue);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (event)
      event.target.value
        ? setValue(event.target.value as T)
        : setValue(initialValue);
  };

  // const reset = () => {
  //   dispatch(setForm(name, ''))
  // }

  return {
    header,
    name,
    type,
    required,
    value,
    handleChange,
  };
}
