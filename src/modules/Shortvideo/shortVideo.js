import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import { Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";

export default function ShortVideo() {
  const [inputs, setInputs] = useState([
    { text: "", start: "00:00", end: "00:00" },
  ]);

  const handleAddInput = () => {
    setInputs([...inputs, { text: "", start: "00:00", end: "00:00" }]);
  };

  const deleteInput = (inp) => {
    const deleteInputs = inputs.filter((ele) => ele !== inp);
    setInputs(deleteInputs);
  };

  // Format input to MM:SS
  const formatTime = (value) => {
    let digits = value.replace(/\D/g, "");
    if (digits.length > 4) digits = digits.slice(0, 4);

    let minutes = digits.slice(0, -2) || "0";
    let seconds = digits.slice(-2) || "0";

    minutes = minutes.padStart(2, "0");
    seconds = seconds.padStart(2, "0");

    if (parseInt(seconds) > 59) seconds = "59";

    return `${minutes}:${seconds}`;
  };

  const toSeconds = (time) => {
    const [m, s] = time.split(":").map(Number);
    return m * 60 + s;
  };

  const fromSeconds = (sec) => {
    if (sec < 0) sec = 0;
    let m = Math.floor(sec / 60);
    let s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleChange = (value, index, field) => {
    const updatedInputs = [...inputs];
    if (field === "start" || field === "end") {
      updatedInputs[index][field] = formatTime(value);
    } else {
      updatedInputs[index][field] = value;
    }
    setInputs(updatedInputs);
    console.log(inputs)
  };

  const handleKeyDown = (e, index, field) => {
    if (field !== "start" && field !== "end") return;

    const inputValue = inputs[index][field];
    let totalSeconds = toSeconds(inputValue);

    const cursorPos = e.target.selectionStart;
    const inMinutes = cursorPos <= 2;

    if (e.key === "ArrowUp") {
      e.preventDefault();
      totalSeconds += inMinutes ? 60 : 1;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      totalSeconds -= inMinutes ? 60 : 1;
    }

    const updatedInputs = [...inputs];
    updatedInputs[index][field] = fromSeconds(totalSeconds);
    setInputs(updatedInputs);
  };

  return (
    <Box
      sx={{
        p: 3,
        display: "flex",
        justifyContent: "center",
        bgcolor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <Box sx={{ flex: 2, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {inputs.map((input, index) => (
          <Card
            key={index}
            sx={{
              width: "32rem",
              mb: 2,
              borderRadius: 3,
              boxShadow: 4,
            }}
          >
            <CardContent>
              <TextField
                fullWidth
                label={`Title ${index + 1}`}
                variant="outlined"
                value={input.text}
                onChange={(e) => handleChange(e.target.value, index, "text")}
                sx={{ mb: 2 }}
              />

              <Box display="flex" gap={2}>
                <TextField
                  label="Start (MM:SS)"
                  value={input.start}
                  onChange={(e) => handleChange(e.target.value, index, "start")}
                  onKeyDown={(e) => handleKeyDown(e, index, "start")}
                  fullWidth
                />
                <TextField
                  label="End (MM:SS)"
                  value={input.end}
                  onChange={(e) => handleChange(e.target.value, index, "end")}
                  onKeyDown={(e) => handleKeyDown(e, index, "end")}
                  fullWidth
                />
              </Box>

              <Box mt={2} display="flex" justifyContent="center">
                <Button
                  variant="contained"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() => deleteInput(input)}
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleAddInput}
          sx={{ borderRadius: 2, fontWeight: "bold", mt: 2 }}
        >
          Add New
        </Button>
      </Box>
    </Box>
  );
}
