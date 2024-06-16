import { Typography, TypographyTypeMap } from "@mui/material";

interface HeaderProps {
  text: string;
  level: TypographyTypeMap["props"]["variant"];
  display?: TypographyTypeMap["props"]["display"];
}

const Header = ({ text, level, display }: HeaderProps) => {
  return (
    <>
      <Typography
        variant={level}
        style={{ marginTop: 10, marginBottom: 10 }}
        display={display}
      >
        {text}
      </Typography>
    </>
  );
};

export default Header;
