import { Entry } from "../../types";
import Text from "../Text";

const EntryDescriptionText = ({ entry }: { entry: Entry }) => {
  return (
    <Text
      text={`${entry.description}`}
      variant="body2"
      fontStyle={"italic"}
      marginTop={1}
      marginBottom={1}
      key={entry.id + "desc"}
    />
  );
};

export default EntryDescriptionText;
