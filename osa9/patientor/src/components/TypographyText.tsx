import { Typography, TypographyTypeMap } from "@mui/material";

interface TypographyTextProps {
  text: string | undefined;
  variant: TypographyTypeMap["props"]["variant"];
}

const TypographyText = ({ text, variant }: TypographyTextProps) => {
  return (
    <Typography variant={variant} gutterBottom>
      {text}
    </Typography>
  );
};

export default TypographyText;
