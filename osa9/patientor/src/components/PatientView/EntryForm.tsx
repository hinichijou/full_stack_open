import { FormEvent, useContext, useState } from "react";
import { Autocomplete, Box, Button, TextField } from "@mui/material";

import { EntryType, EntryWithoutId, HealthCheckRating } from "../../types";
import { assertNever } from "../../utils";
import Header from "../Header";
import Input from "../Input";
import EntryFormBox from "./EntryFormBox";
import { useField } from "../../hooks";
import HospitalEntryForm from "./HospitalEntryForm";
import HealthCheckEntryForm from "./HealthCheckEntryForm";
import OccupationalHealthcareEntryForm from "./OccupationalHealthcareEntryForm";
import { DiagnosisContext } from "../../App";

const EntryForm = ({
  entryType,
  submitForm,
  cancelForm,
}: {
  entryType: EntryType;
  submitForm: (entry: EntryWithoutId) => void;
  cancelForm: () => void;
}) => {
  const description = useField<string>({
    header: "Description",
    name: "description",
    initialValue: "",
    required: true,
  });
  const date = useField<Date>({
    header: "Date",
    name: "date",
    initialValue: new Date(),
    type: "date",
    required: true,
  });
  const specialist = useField<string>({
    header: "Specialist",
    name: "specialist",
    initialValue: "",
    required: true,
  });
  const [selectedDiagnosisCodes, setSelectedDiagnosisCodes] = useState<
    string[]
  >([]);

  const diagnoses = useContext(DiagnosisContext);

  const inputFields = [
    <Input<string> {...description} key={"DescriptionForm"} />,
    <Input<Date> {...date} key={"DateForm"} />,
    <Input<string> {...specialist} key={"SpecialistForm"} />,
    <Autocomplete
      multiple
      key={"DiagnosisCodesSelect"}
      id="diagnosiscodes"
      options={diagnoses ? diagnoses.map((d) => d.code) : []}
      getOptionLabel={(option) => option}
      value={selectedDiagnosisCodes}
      onChange={(_event, newInputValue) => {
        setSelectedDiagnosisCodes(newInputValue);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Diagnosis codes"
          placeholder="Select code"
          key={"DiagnosisCodesField"}
        />
      )}
    ></Autocomplete>,
  ];

  switch (entryType) {
    case EntryType.Hospital:
      inputFields.push(<HospitalEntryForm key={"HospitalEntryForm"} />);
      break;
    case EntryType.OccupationalHealthcare:
      inputFields.push(
        <OccupationalHealthcareEntryForm
          key={"OccupationalHealthcareEntryForm"}
        />
      );
      break;
    case EntryType.HealthCheck:
      inputFields.push(<HealthCheckEntryForm key={"HealthCheckEntryForm"} />);
      break;
    default:
      assertNever(entryType);
      break;
  }

  const sendForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget) return;

    const newEntry: EntryWithoutId = {
      description: description.value,
      date: date.value,
      specialist: specialist.value,
      type: entryType,
      diagnosisCodes: selectedDiagnosisCodes,
      ...(entryType === EntryType.Hospital &&
        event.currentTarget.dischargeDate &&
        event.currentTarget.dischargeCriteria && {
          discharge: {
            date: event.currentTarget.dischargeDate.value,
            criteria: event.currentTarget.dischargeCriteria.value,
          },
        }),
      ...(entryType === EntryType.HealthCheck &&
        event.currentTarget.healthCheckRating && {
          healthCheckRating:
            HealthCheckRating[event.currentTarget.healthCheckRating.value],
        }),
      ...(entryType === EntryType.OccupationalHealthcare &&
        event.currentTarget.employerName &&
        event.currentTarget.sickLeaveStart &&
        event.currentTarget.sickLeaveEnd && {
          employerName: event.currentTarget.employerName.value,
          sickLeave: {
            startDate: event.currentTarget.sickLeaveStart.value,
            endDate: event.currentTarget.sickLeaveEnd.value,
          },
        }),
    };

    //console.log(newEntry);
    submitForm(newEntry);
  };

  return (
    <EntryFormBox>
      <Header text={`New ${entryType.toString()} entry`} level={"h6"} />
      <form onSubmit={sendForm}>
        <Box sx={{ display: "grid", gap: 2 }}>
          {inputFields}
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Button variant="contained" color="error" onClick={cancelForm}>
              Cancel
            </Button>
            <Button variant="contained" color="success" type="submit">
              Add
            </Button>
          </Box>
        </Box>
      </form>
    </EntryFormBox>
  );
};

export default EntryForm;
