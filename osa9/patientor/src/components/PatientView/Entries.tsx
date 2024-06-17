import { Entry } from "../../types";
import Header from "../Header";
import EntryDetails from "./EntryDetails";

const Entries = ({ entries }: { entries: Entry[] }) => {
  if (!entries || entries.length === 0) return null;

  const entriesElements = [];

  for (const entry of entries) {
    entriesElements.push(
      <EntryDetails entry={entry} key={"entry" + entry.id} />
    );
  }

  return (
    <>
      <Header text={"Entries"} level={"h5"} />
      {entriesElements}
    </>
  );
};

export default Entries;
