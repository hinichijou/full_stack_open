import { Box } from "@mui/material/";

const EntryFormBox = ({ children }: React.PropsWithChildren) => {
  return (
    <Box
      margin={1}
      padding={1}
      sx={{ border: 1, borderRadius: 1, borderStyle: "dashed" }}
    >
      {children}
    </Box>
  );
};

export default EntryFormBox;
