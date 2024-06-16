import { List, ListItem } from "@mui/material";

import { Entry } from "../../types";
import Header from "../Header";
import Text from "../Text";

const Entries = ({ entries }: { entries: Entry[] }) => {
  //Possibly unnecessary:
  //React Router v6 uses the new History API to manage the browser history, which allows it to maintain the state even when the page is refreshed.
  //This means that the components and their states will be preserved when the user refreshes the page, as long as the URL remains the same.
  if (!entries || entries.length === 0) return null;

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
            {code}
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
