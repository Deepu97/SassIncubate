import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, IconButton, Alert, InputAdornment, Tooltip } from "@mui/material";
import { Box, Typography, Link } from "@mui/material";
import { Email, Phone, Lock, Send, CheckCircle, Refresh } from "@mui/icons-material"; // MUI Icons
import axios from "axios";


function SignUpPage() {
    let navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        mobileNumber: "",
        emailOtp: "",
        mobileOtp: "",
    });

    const [errors, setErrors] = useState({});
    const [emailVerified, setEmailVerified] = useState(false);
    const [mobileVerified, setMobileVerified] = useState(false);
    const [otpSentEmail, setOtpSentEmail] = useState(false);
    const [otpSentMobile, setOtpSentMobile] = useState(false);
    const [alert, setAlert] = useState({ open: false, message: "", severity: "info" });

    const showAlert = (message, severity) => {
        setAlert({ open: true, message, severity });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setErrors({ ...errors, [name]: "" });
    };

    const sendOtpEmail = async () => {
        if (!formData.email) return setErrors({ ...errors, email: "Please enter an email" });

        try {
            await axios.post("/api/send-email-otp", { email: formData.email });
            setOtpSentEmail(true);
            showAlert("OTP sent to email!", "success");
        } catch (error) {
            showAlert("Failed to send OTP to email", "error");
        }
    };

    const sendOtpMobile = async () => {
        if (!formData.mobileNumber) return setErrors({ ...errors, mobileNumber: "Please enter a mobile number" });

        try {
            await axios.post("/api/send-mobile-otp", { mobile: formData.mobileNumber });
            setOtpSentMobile(true);
            showAlert("OTP sent to mobile!", "success");
        } catch (error) {
            showAlert("Failed to send OTP to mobile", "error");
        }
    };

    const verifyEmailOtp = async () => {
        if (!formData.emailOtp) return setErrors({ ...errors, emailOtp: "Enter OTP" });

        try {
            const response = await axios.post("/api/verify-email-otp", {
                email: formData.email,
                otp: formData.emailOtp,
            });

            if (response.data.verified) {
                setEmailVerified(true);
                showAlert("Email verified successfully!", "success");
            } else {
                showAlert("Invalid Email OTP", "error");
            }
        } catch (error) {
            showAlert("Failed to verify Email OTP", "error");
        }
    };

    const verifyMobileOtp = async () => {
        if (!formData.mobileOtp) return setErrors({ ...errors, mobileOtp: "Enter OTP" });

        try {
            const response = await axios.post("/api/verify-mobile-otp", {
                mobile: formData.mobileNumber,
                otp: formData.mobileOtp,
            });

            if (response.data.verified) {
                setMobileVerified(true);
                showAlert("Mobile verified successfully!", "success");
            } else {
                showAlert("Invalid Mobile OTP", "error");
            }
        } catch (error) {
            showAlert("Failed to verify Mobile OTP", "error");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!emailVerified || !mobileVerified) {
            return showAlert("Please verify email and mobile first", "error");
        }

        try {
            await axios.post("/api/register", formData);
            showAlert("Account Created Successfully!", "success");
            navigate("/login");
        } catch (error) {
            showAlert("Registration Failed", "error");
        }
    };

    return (
        <div className="login-main">
            <Box className="login-heading">
                <Typography variant="h5">Sign in to your account</Typography>
                <Typography variant="body2">
                    Already have an account?{" "}
                    <Link href="/login" underline="hover">
                        Get started
                    </Link>
                </Typography>
            </Box>

            {alert?.open&&<Alert severity={alert.severity}>{alert.message}</Alert>}

            <form onSubmit={handleSubmit} className="login-form">
                <TextField
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    error={!!errors.fullName}
                    helperText={errors.fullName}
                    fullWidth margin="normal"
                />

                <TextField
                    label="Email Id"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    fullWidth margin="normal"
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <Tooltip title="Send OTP">
                                    <IconButton onClick={sendOtpEmail} disabled={otpSentEmail}>
                                        <Send color="primary"/>
                                    </IconButton>
                                </Tooltip>
                            </InputAdornment>
                        ),
                    }}
                />
                {otpSentEmail && (
                    <TextField
                        label="Enter OTP"
                        name="emailOtp"
                        value={formData.emailOtp}
                        onChange={handleChange}
                        error={!!errors.emailOtp}
                        helperText={errors.emailOtp}
                        fullWidth margin="normal"
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <Tooltip title="Verify OTP">
                                        <IconButton onClick={verifyEmailOtp} disabled={emailVerified}>
                                            <CheckCircle color="primary"/>
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Resend OTP">
                                        <IconButton onClick={sendOtpEmail}>
                                            <Refresh color="primary"/>
                                        </IconButton>
                                    </Tooltip>
                                </InputAdornment>
                            ),
                        }}
                    />
                )}

                <TextField
                    label="Mobile Number"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    error={!!errors.mobileNumber}
                    helperText={errors.mobileNumber}
                    fullWidth margin="normal"
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <Tooltip title="Send OTP">
                                    <IconButton onClick={sendOtpMobile} disabled={otpSentMobile}>
                                        <Send  color="primary"/>
                                    </IconButton>
                                </Tooltip>
                            </InputAdornment>
                        ),
                    }}
                />
                {otpSentMobile && (
                    <TextField
                        label="Enter OTP"
                        name="mobileOtp"
                        value={formData.mobileOtp}
                        onChange={handleChange}
                        error={!!errors.mobileOtp}
                        helperText={errors.mobileOtp}
                        fullWidth margin="normal"
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <Tooltip title="Verify OTP">
                                        <IconButton onClick={verifyMobileOtp} disabled={mobileVerified}>
                                            <CheckCircle color="primary"/>
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Resend OTP">
                                        <IconButton onClick={sendOtpMobile}>
                                            <Refresh color="primary"/>
                                        </IconButton>
                                    </Tooltip>
                                </InputAdornment>
                            ),
                        }}
                    />
                )}

                <Button type="submit" variant="contained" color="success" disabled={!emailVerified || !mobileVerified} fullWidth>Create Account</Button>
            </form>

            {/* <Snackbar open={alert.open} autoHideDuration={3000} onClose={() => setAlert({ ...alert, open: false })}>
                
            </Snackbar> */}
        </div>
    );
}

export default SignUpPage;
