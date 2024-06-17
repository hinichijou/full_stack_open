import { SvgIcon } from "@mui/material";
import HealingIcon from "@mui/icons-material/Healing";

import { HospitalEntry } from "../../types";
import EntryBox from "./EntryBox";
import EntryDateText from "./EntryDateText";
import EntryDescriptionText from "./EntryDescriptionText";
import EntryDiagnosedText from "./EntryDiagnosedText";
import DiagnosisCodesList from "./DiagnosisCodesList";
import Text from "../Text";

const ListHospitalEntry = ({ entry }: { entry: HospitalEntry }) => {
  return (
    <EntryBox>
      <EntryDateText entry={entry} />
      <SvgIcon style={{ marginLeft: 10 }} component={HealingIcon} />
      <EntryDescriptionText entry={entry} />
      <DiagnosisCodesList entry={entry} />
      <Text
        text={`Discharged: ${entry.discharge.date}`}
        variant="body2"
        fontStyle={"italic"}
        key={entry.id + "disdate"}
      />
      <Text
        text={`Reason: ${entry.discharge.criteria}`}
        variant="body2"
        fontStyle={"italic"}
        key={entry.id + "discri"}
      />
      <EntryDiagnosedText entry={entry} />
    </EntryBox>
  );
};

export default ListHospitalEntry;
