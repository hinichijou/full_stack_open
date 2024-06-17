import { SvgIcon } from "@mui/material";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import FavoriteIcon from "@mui/icons-material/Favorite";

import { HealthCheckEntry, HealthCheckRating } from "../../types";
import EntryBox from "./EntryBox";
import EntryDateText from "./EntryDateText";
import EntryDescriptionText from "./EntryDescriptionText";
import EntryDiagnosedText from "./EntryDiagnosedText";
import DiagnosisCodesList from "./DiagnosisCodesList";
import { assertNever } from "../../utils";

const ListHealthCheckEntry = ({ entry }: { entry: HealthCheckEntry }) => {
  const getRatingColor = (rating: HealthCheckRating) => {
    switch (rating) {
      case HealthCheckRating.Healthy:
        return "#4caf50";
      case HealthCheckRating.LowRisk:
        return "#ff9800";
      case HealthCheckRating.HighRisk:
        return "#ef5350";
      case HealthCheckRating.CriticalRisk:
        return "#c62828";
      default:
        return assertNever(rating);
    }
  };

  return (
    <EntryBox>
      <EntryDateText entry={entry} />
      <SvgIcon style={{ marginLeft: 10 }} component={MedicalServicesIcon} />
      <EntryDescriptionText entry={entry} />
      <SvgIcon
        style={{ marginLeft: 2, marginTop: 1 }}
        component={FavoriteIcon}
        sx={{ color: getRatingColor(entry.healthCheckRating) }}
      />
      <DiagnosisCodesList entry={entry} />
      <EntryDiagnosedText entry={entry} />
    </EntryBox>
  );
};

export default ListHealthCheckEntry;
