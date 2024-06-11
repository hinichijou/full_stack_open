export const tryCastNumber = (argument: string): number | null => {
  const value = Number(argument);
  if (Number.isNaN(value)) return null;

  return value;
};
