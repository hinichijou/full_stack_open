import { SvgIcon } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";

import { OccupationalHealthcareEntry } from "../../types";
import EntryBox from "./EntryBox";
import EntryDateText from "./EntryDateText";
import EntryDescriptionText from "./EntryDescriptionText";
import EntryDiagnosedText from "./EntryDiagnosedText";
import DiagnosisCodesList from "./DiagnosisCodesList";
import Text from "../Text";

const ListOccupationalHealthcareEntry = ({
  entry,
}: {
  entry: OccupationalHealthcareEntry;
}) => {
  return (
    <EntryBox>
      <EntryDateText entry={entry} />
      <SvgIcon style={{ marginLeft: 10 }} component={WorkIcon} />
      <Text
        text={`${entry.employerName}`}
        variant="body2"
        fontStyle={"italic"}
        display={"inline"}
        marginLeft={2}
        key={entry.id + "emp"}
      />
      <EntryDescriptionText entry={entry} />
      <DiagnosisCodesList entry={entry} />
      {entry.sickLeave ? (
        <Text
          text={`On sickleave from ${entry.sickLeave.startDate} to ${entry.sickLeave.endDate}`}
          variant="body2"
          fontStyle={"italic"}
          key={entry.id + "sick"}
        />
      ) : null}
      <EntryDiagnosedText entry={entry} />
    </EntryBox>
  );
};

export default ListOccupationalHealthcareEntry;
