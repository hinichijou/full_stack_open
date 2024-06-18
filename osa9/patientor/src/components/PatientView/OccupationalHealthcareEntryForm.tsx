import { useField } from "../../hooks";
import Input from "../Input";

const OccupationalHealthcareEntryForm = () => {
  const employerName = useField<string>({
    header: "Employer name",
    name: "employerName",
    initialValue: "",
    required: true,
  });

  const sickLeaveStart = useField<Date>({
    header: "Sick leave start date",
    name: "sickLeaveStart",
    initialValue: new Date(),
    type: "date",
  });

  const sickLeaveEnd = useField<Date>({
    header: "Sick leave end date",
    name: "sickLeaveEnd",
    initialValue: new Date(),
    type: "date",
  });

  return (
    <>
      <Input<string> {...employerName} />
      <Input<Date> {...sickLeaveStart} />
      <Input<Date> {...sickLeaveEnd} />
    </>
  );
};

export default OccupationalHealthcareEntryForm;
