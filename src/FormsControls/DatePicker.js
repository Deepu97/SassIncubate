import React, { useEffect, useState, useContext } from "react";
import { LocalizationProvider, DesktopDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TextField } from "@mui/material";
import moment from "moment";
import { FormContext } from "../Component/Forms/FormContext";
import ThemeControls from "../Component/ThemesControl/Config";

export default function DatePicker(props) {
  const { useStyle } = ThemeControls;
  const classes = useStyle();
  const { handleChange } = useContext(FormContext);

  const {
    field_id,
    field_label,
    field_value,
    field_temp_value,
    field_minvalue,
    field_disabled,
    field_pastDisable,
    field_helperText,
    field_mandatory
  } = props;

  const formatDate = (date, format = "DD-MM-YYYY") => {
    return date ? moment(date, ["DD-MM-YYYY", "YYYY-MM-DD"]).format(format) : "";
  };

  const [value, setValue] = useState(formatDate(field_value));
  const minDate = field_minvalue === "past" ? moment().startOf("day") : moment(field_minvalue);

  useEffect(() => {
    if (field_temp_value) {
      const formattedDate = formatDate(field_temp_value);
      setValue(formattedDate);
      handleChange(field_id, formattedDate, formattedDate);
    }
  }, [field_temp_value]);

  const handleDateChange = (newValue) => {
    const formattedDate = formatDate(newValue);
    setValue(formattedDate);
    handleChange(field_id, formattedDate, formattedDate);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DesktopDatePicker
        label={field_mandatory === "yes" ? `${field_label} *` : field_label}
        className={classes.input}
        inputFormat="DD/MM/YYYY"
        value={value ? moment(value, "DD-MM-YYYY") : null}
        onChange={handleDateChange}
        disabled={field_disabled}
        minDate={minDate}
        disablePast={field_pastDisable}
        renderInput={(params) => (
          <TextField {...params} helperText={field_helperText} fullWidth />
        )}
      />
    </LocalizationProvider>
  );
}
