import { useContext } from "react";
import { List, ListItem } from "@mui/material";

import { Entry } from "../../types";
import Header from "../Header";
import Text from "../Text";
import { DiagnosisContext } from "../../App";

const Entries = ({ entries }: { entries: Entry[] }) => {
  const diagnoses = useContext(DiagnosisContext);

  if (!entries || entries.length === 0) return null;

  const getDiagnosisWithCode = (code: string) => {
    if (!diagnoses) return null;
    const diagnosis = diagnoses.find((d) => d.code === code);
    return diagnosis ? diagnosis.name : null;
  };

  const entriesElements = [];

  for (const entry of entries) {
    const entryCodeElements: JSX.Element[] = [];
    const entryElements = [
      <Text
        text={`${entry.date}`}
        variant="body2"
        display={"inline"}
        key={entry.id + "date"}
      />,
      <Text
        text={`${entry.description}`}
        variant="body2"
        fontStyle={"italic"}
        display={"inline"}
        marginLeft={10}
        key={entry.id + "desc"}
      />,
      <List
        key={entry.id + "codes"}
        sx={{
          listStyleType: "disc",
          ml: 20,
        }}
      >
        {entryCodeElements}
      </List>,
    ];
    if (entry.diagnosisCodes) {
      for (const code of entry.diagnosisCodes) {
        entryCodeElements.push(
          <ListItem
            sx={{ display: "list-item", height: 30 }}
            key={entry.id + code}
          >
            <Text
              text={`${code}: ${getDiagnosisWithCode(code)}`}
              variant="body2"
            />
          </ListItem>
        );
      }
    }
    entriesElements.push(entryElements);
  }

  return (
    <>
      <Header text={"Entries"} level={"h5"} />
      {entriesElements}
    </>
  );
};

export default Entries;
