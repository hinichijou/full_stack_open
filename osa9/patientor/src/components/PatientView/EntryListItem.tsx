import { Entry } from "../../types";
import EntryBox from "./EntryBox";
import EntryDateText from "./EntryDateText";
import EntryDescriptionText from "./EntryDescriptionText";
import EntryDiagnosedText from "./EntryDiagnosedText";
import DiagnosisCodesList from "./DiagnosisCodesList";

const EntryListItem = ({ entry }: { entry: Entry }) => {
  return (
    <EntryBox>
      <EntryDateText entry={entry} />
      <EntryDescriptionText entry={entry} />
      <DiagnosisCodesList entry={entry} />
      <EntryDiagnosedText entry={entry} />
    </EntryBox>
  );
};

export default EntryListItem;
