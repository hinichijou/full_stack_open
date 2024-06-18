import { useField } from "../../hooks";
import Input from "../Input";

const HospitalEntryForm = () => {
  const dischargeDate = useField<Date>({
    header: "Discharge date",
    name: "dischargeDate",
    initialValue: new Date(),
    type: "date",
    required: true,
  });

  const dischargeCriteria = useField<string>({
    header: "Discharge criteria",
    name: "dischargeCriteria",
    initialValue: "",
    required: true,
  });

  return (
    <>
      <Input<Date> {...dischargeDate} />{" "}
      <Input<string> {...dischargeCriteria} />
    </>
  );
};

export default HospitalEntryForm;
