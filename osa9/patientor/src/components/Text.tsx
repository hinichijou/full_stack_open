import { Typography, TypographyTypeMap } from "@mui/material";

interface Props {
  text: string | undefined;
  variant: TypographyTypeMap["props"]["variant"];
  fontStyle?: TypographyTypeMap["props"]["fontStyle"];
  display?: TypographyTypeMap["props"]["display"];
  marginLeft?: number;
  marginRight?: number;
  marginTop?: number;
  marginBottom?: number;
}

const Text = ({
  text,
  variant,
  fontStyle,
  display,
  marginLeft,
  marginRight,
  marginTop,
  marginBottom,
}: Props) => {
  return (
    <Typography
      variant={variant}
      fontStyle={fontStyle}
      display={display}
      ml={marginLeft}
      mr={marginRight}
      mt={marginTop}
      mb={marginBottom}
    >
      {text}
    </Typography>
  );
};

export default Text;
