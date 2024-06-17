import { Entry } from "../../types";
import Text from "../Text";

const EntryDiagnosedText = ({ entry }: { entry: Entry }) => {
  return (
    <Text
      text={`Diagnose by ${entry.specialist}`}
      variant="body2"
      key={entry.id + "spec"}
      marginTop={2}
    />
  );
};

export default EntryDiagnosedText;
