export const tryCastNumber = (argument: any): number | null => {
  const value = Number(argument);
  if (Number.isNaN(value)) return null;

  return value;
};
