import { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

import { HealthCheckRating } from "../../types";
import { FormControl } from "@mui/material";

const HealthCheckEntryForm = () => {
  const [selectedHealthCheckRating, setSelectedHealthCheckRating] =
    useState<HealthCheckRating>();

  const menuItems = [];

  for (const v of Object.values(HealthCheckRating)) {
    if (typeof v === "string")
      menuItems.push(
        <MenuItem value={v} key={v}>
          {v.toString()}
        </MenuItem>
      );
  }

  return (
    <FormControl>
      <InputLabel id="rating-select-label" required={true}>
        Health check rating
      </InputLabel>
      <Select
        labelId="rating-select-label"
        label="Health check rating"
        name="healthCheckRating"
        value={selectedHealthCheckRating ? selectedHealthCheckRating : ""}
        required={true}
        onChange={(event) => {
          setSelectedHealthCheckRating(event.target.value as HealthCheckRating);
        }}
      >
        {menuItems}
      </Select>
    </FormControl>
  );
};

export default HealthCheckEntryForm;
