import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { SvgIcon } from "@mui/material";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

import { Gender, Patient } from "../../types";
import patientService from "../../services/patients";
import Header from "../Header";
import Text from "../Text";
import Entries from "./Entries";

const PatientView = () => {
  const id = useLocation().state.patientId;
  const [patient, setPatient] = useState<Patient>();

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

  return (
    <>
      <div></div>
      <Header text={patient.name} level={"h4"} display={"inline-block"} />
      <SvgIcon style={{ marginLeft: 10 }} component={icon} />
      <Text text={`ssn: ${patient.ssn}`} variant="body1" />
      <Text text={`occupation: ${patient.occupation}`} variant="body1" />
      <Entries entries={patient.entries} />
    </>
  );
};

export default PatientView;
