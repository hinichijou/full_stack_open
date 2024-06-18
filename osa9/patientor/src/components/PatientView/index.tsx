import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SvgIcon,
} from "@mui/material";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

import { EntryType, Gender, Patient } from "../../types";
import patientService from "../../services/patients";
import Header from "../Header";
import Text from "../Text";
import Entries from "./Entries";
import EntryForm from "./EntryForm";

const PatientView = () => {
  const id = useLocation().state.patientId;
  const [patient, setPatient] = useState<Patient>();
  const [selectedEntryType, setSelectedEntryType] = useState<EntryType>();

  useEffect(() => {
    patientService.getById(id).then((patient) => setPatient(patient));
  }, [id]);

  if (!patient) return null;

  const icon =
    patient.gender === Gender.Female
      ? FemaleIcon
      : patient.gender === Gender.Male
      ? MaleIcon
      : QuestionMarkIcon;

  const menuItems = [];

  for (const v of Object.values(EntryType)) {
    menuItems.push(
      <MenuItem value={v} key={v}>
        {v.toString()}
      </MenuItem>
    );
  }

  return (
    <>
      <div></div>
      <Header text={patient.name} level={"h4"} display={"inline-block"} />
      <SvgIcon style={{ marginLeft: 10 }} component={icon} />
      <Text text={`ssn: ${patient.ssn}`} variant="body1" />
      <Text text={`occupation: ${patient.occupation}`} variant="body1" />
      <FormControl fullWidth style={{ marginTop: 10, marginBottom: 10 }}>
        <InputLabel id="select-label">Select entry type</InputLabel>
        <Select
          labelId="select-label"
          label="Select entry type"
          value={selectedEntryType ? selectedEntryType : ""}
          onChange={(event) => {
            setSelectedEntryType(event.target.value as EntryType);
          }}
        >
          {menuItems}
        </Select>
      </FormControl>
      {selectedEntryType ? (
        <EntryForm
          entryType={selectedEntryType}
          cancelForm={() => {
            setSelectedEntryType(undefined);
          }}
        />
      ) : null}
      <Entries entries={patient.entries} />
    </>
  );
};

export default PatientView;
