import React, { useState } from "react";
import { FormControl, Select, MenuItem } from "@mui/material";

const TimeRangeSelector = ({ onChange }) => {
  const [selectedRange, setSelectedRange] = useState("7d");

  const handleChange = (event) => {
    setSelectedRange(event.target.value);
    if (onChange) onChange(event.target.value);
  };

  return (
    <FormControl sx={{ minWidth: 150 }}>
      <Select value={selectedRange} onChange={handleChange} displayEmpty>
        <MenuItem value="7d">Last 7 Days</MenuItem>
        <MenuItem value="30d">Last 30 Days</MenuItem>
        <MenuItem value="90d">Last 90 Days</MenuItem>
        <MenuItem value="6m">Last 6 Months</MenuItem>
      </Select>
    </FormControl>
  );
};

export default TimeRangeSelector;
