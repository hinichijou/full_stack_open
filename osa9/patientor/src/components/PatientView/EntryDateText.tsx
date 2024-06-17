import { Entry } from "../../types";
import Text from "../Text";

const EntryDateText = ({ entry }: { entry: Entry }) => {
  return (
    <Text
      text={`${entry.date}`}
      variant="body2"
      display={"inline"}
      key={entry.id + "date"}
    />
  );
};

export default EntryDateText;
