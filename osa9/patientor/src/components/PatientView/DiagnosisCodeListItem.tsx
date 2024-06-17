import { useContext } from "react";
import ListItem from "@mui/material/ListItem";

import { DiagnosisContext } from "../../App";
import Text from "../Text";

const DiagnosisCodeListItem = ({ code }: { code: string }) => {
  const diagnoses = useContext(DiagnosisContext);

  const getDiagnosisWithCode = (code: string) => {
    if (!diagnoses) return null;
    const diagnosis = diagnoses.find((d) => d.code === code);
    return diagnosis ? diagnosis.name : null;
  };

  return (
    <ListItem sx={{ display: "list-item", height: 30 }} key={code}>
      <Text text={`${code}: ${getDiagnosisWithCode(code)}`} variant="body2" />
    </ListItem>
  );
};

export default DiagnosisCodeListItem;
