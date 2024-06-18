import { Entry, EntryType } from "../../types";
import { assertNever } from "../../utils";
import ListHealthCheckEntry from "./ListHealthCheckEntry";
import ListHospitalEntry from "./ListHospitalEntry";
import ListOccupationalHealthcareEntry from "./ListOccupationalHealthcareEntry";

const EntryDetails: React.FC<{ entry: Entry }> = ({ entry }) => {
  switch (entry.type) {
    case EntryType.Hospital:
      return <ListHospitalEntry entry={entry} />;
    case EntryType.OccupationalHealthcare:
      return <ListOccupationalHealthcareEntry entry={entry} />;
    case EntryType.HealthCheck:
      return <ListHealthCheckEntry entry={entry} />;
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
