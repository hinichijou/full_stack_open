import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import {
  Alert,
  DialogContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SvgIcon,
} from "@mui/material";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

import { EntryType, EntryWithoutId, Gender, Patient } from "../../types";
import patientService from "../../services/patients";
import Header from "../Header";
import Text from "../Text";
import Entries from "./Entries";
import EntryForm from "./EntryForm";
import axios from "axios";

const PatientView = () => {
  const id = useLocation().state.patientId;
  const [patient, setPatient] = useState<Patient>();
  const [selectedEntryType, setSelectedEntryType] = useState<EntryType>();
  const [error, setError] = useState<string>();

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

  const submitForm = async (newEntry: EntryWithoutId) => {
    try {
      const entry = await patientService.createEntry(id, newEntry);
      const newEntries = patient.entries.concat(entry);
      setPatient({ ...patient, entries: newEntries });
      cancelForm();
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        if (e?.response?.data && typeof e?.response?.data === "string") {
          const message = e.response.data.replace(
            "Something went wrong. Error: ",
            ""
          );
          console.error(message);
          setError(message);
        } else {
          setError("Unrecognized axios error");
        }
      } else {
        console.error("Unknown error", e);
        setError("Unknown error");
      }
    }
  };

  const cancelForm = () => {
    setSelectedEntryType(undefined);
    setError(undefined);
  };

  return (
    <>
      <div></div>
      <Header text={patient.name} level={"h4"} display={"inline-block"} />
      <SvgIcon style={{ marginLeft: 10 }} component={icon} />
      <Text text={`ssn: ${patient.ssn}`} variant="body1" />
      <Text text={`occupation: ${patient.occupation}`} variant="body1" />
      <DialogContent>
        {error && <Alert severity="error">{error}</Alert>}
      </DialogContent>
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
          submitForm={submitForm}
          cancelForm={cancelForm}
        />
      ) : null}
      <Entries entries={patient.entries} />
    </>
  );
};

export default PatientView;
