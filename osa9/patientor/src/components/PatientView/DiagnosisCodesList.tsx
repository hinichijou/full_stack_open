import List from "@mui/material/List";

import { Entry } from "../../types";
import DiagnosisCodeListItem from "./DiagnosisCodeListItem";

const DiagnosisCodesList = ({ entry }: { entry: Entry }) => {
  if (!entry.diagnosisCodes || entry.diagnosisCodes.length === 0) return null;

  const getEntryCodeElements = (entry: Entry) => {
    const entryCodeElements: JSX.Element[] = [];
    if (entry.diagnosisCodes) {
      for (const code of entry.diagnosisCodes) {
        entryCodeElements.push(
          <DiagnosisCodeListItem
            code={code}
            key={"diagnosis" + entry.id + code}
          />
        );
      }
    }
    return entryCodeElements;
  };

  return (
    <List
      key={entry.id + "codes"}
      sx={{
        listStyleType: "disc",
        ml: 5,
        mb: 2,
      }}
    >
      {getEntryCodeElements(entry)}
    </List>
  );
};

export default DiagnosisCodesList;
