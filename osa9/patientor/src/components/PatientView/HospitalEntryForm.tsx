import { useField } from "../../hooks";
import Input from "../Input";

const HospitalEntryForm = () => {
  const discharge = useField<Date>({
    header: "Discharge date",
    name: "discharge",
    initialValue: new Date(),
    type: "date",
    required: true,
  });

  return <Input<Date> {...discharge} />;
};

export default HospitalEntryForm;
