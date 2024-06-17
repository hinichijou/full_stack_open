import { Box } from "@mui/material/";

const EntryBox = ({ children }: React.PropsWithChildren) => {
  return (
    <Box margin={1} padding={1} sx={{ border: 1, borderRadius: 1 }}>
      {children}
    </Box>
  );
};

export default EntryBox;
