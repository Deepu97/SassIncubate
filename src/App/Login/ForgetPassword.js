import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography } from "@mui/material";
import { Email } from "@mui/icons-material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const ForgetPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState({ status: false, message: "" });

  const validateEmail = (email) => {
    // Regular expression for basic email validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError({ status: true, message: "Email is required" });
    } else if (!validateEmail(email)) {
      setError({ status: true, message: "Invalid email format" });
    } else {
      setError({ status: false, message: "" });
      console.log("Reset link sent to:", email);
      // Call API for password reset
    }
  };

  return (
    <Box width="100%" className="login-heading">
      <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
        Forget Password
      </Typography>
      <Typography variant="body2" sx={{ mb: 3 }}>
        Enter your email below to receive password reset instructions.
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error.status}
          helperText={error.status ? error.message : ""}
          InputProps={{
            endAdornment: <Email color={error.status ? "error" : "primary"} />,
          }}
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2, backgroundColor: "#1976d2" }}
        >
          Send Reset Link
        </Button>
      </form>

      <Button
        fullWidth
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/login")}
      >
        Back to Login
      </Button>
    </Box>
  );
};

export default ForgetPassword;
