import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CHANGEPASSWORD } from "../../services/APIServices";
import { Snackbar, Alert, TextField, Button, IconButton, Box, Typography, Grid, Card } from "@mui/material";
import { MdOutlineVisibilityOff, MdOutlineVisibility } from "react-icons/md";
import { passwordStrength } from "check-password-strength";
import ChangePassword from "../../images/template/ChangePassword.png";

function ResetPassword() {
    const [loginMsg, setLoginMsg] = useState("");
    const [succesMsg, setSuccesMsg] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [errorMsgCfm, setErrorMsgCfm] = useState("");
    const [open, setOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showCfmPassword, setShowCfmPassword] = useState(false);
    const [restToken, setRestToken] = useState(null);
    let navigate = useNavigate();
    const Passchang = ""
    useEffect(() => {
        const token = localStorage.getItem("token");
        setRestToken(token);
    }, []);

    const handleClose = () => setOpen(false);
    const handleClickShowPassword = () => setShowPassword(!showPassword);
    const handleClickShowCfmPassword = () => setShowCfmPassword(!showCfmPassword);

    function validatePassword(password) {
        if (!password) return "Password is required.";
        if (password.length < 8) return "Password should be at least 8 characters long.";
        if (!/[A-Z]/.test(password)) return "Password should contain at least one uppercase letter.";
        if (!/[a-z]/.test(password)) return "Password should contain at least one lowercase letter.";
        if (!/[0-9]/.test(password)) return "Password should contain at least one digit.";
        if (!/[!@#$%^&*]/.test(password)) return "Password should have at least one special symbol.";
        return "";
    }

    function handlePasswordChange(e) {
        const newPassword = e.target.value;
        setPassword(newPassword);
        setErrorMsg(validatePassword(newPassword));
    }

    function handlePasswordConfirmChange(e) {
        setPasswordConfirm(e.target.value);
        setErrorMsgCfm(password !== e.target.value ? "Passwords do not match." : "");
    }

    async function funcResetPassword() {
        if (!password || !passwordConfirm) {
            setErrorMsg("Please enter a password.");
            setErrorMsgCfm("Please confirm your password.");
            return;
        }
        if (password !== passwordConfirm) {
            setErrorMsgCfm("Passwords do not match.");
            return;
        }

        const data = { passcode: password, passcodeverify: passwordConfirm };
        try {
            let resData = await CHANGEPASSWORD(data, "user/updatepassword", restToken);
            if (resData?.statusCode === "SUCCESS") {
                setSuccesMsg("Password has been changed successfully.");
                localStorage.removeItem("token");
                setTimeout(() => navigate("/"), 3000);
            } else {
                setLoginMsg("Failed to change the password. Please try again later.");
                setOpen(true);
            }
        } catch (err) {
            setLoginMsg("An error occurred. Please try again.");
            setOpen(true);
        }
    }

    return (
        <Grid container sx={{
            height: "100%", overflow: "hidden",
            backgroundImage: "",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
        }}
        >
            {/* Left Side - Full Image Background */}
            <Grid
                item
                xs={12}
                md={4}
                sx={{
                    //   backgroundImage: `url(${ChangePassword})`,
                    //   backgroundSize: "cover",
                    //   backgroundPosition: "center",
                    display: "flex",
                    justifyContent: "center",
                    textAlign: "center",
                    flexDirection:"column",
                    alignItems: 'center',
                    padding: 3,
                }}
            >
                <img src={ChangePassword} alt="password" width={380} height={300} />
                <h2>Secure Your Account</h2>
                <p>Set a new password to keep your account safe. Ensure your password is strong and unique.</p>
            </Grid>

            {/* Right Side - Forms Render Here */}
            <Grid
                item
                xs={12}
                md={8}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 4,
                    backgroundColor: "",
                }}
            >
                <Box width="100%" maxWidth={400}>
                    <Typography variant="h5" mb={2}>Change Password</Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                        Enter your new password below, we're just being extra safe.
                    </Typography>
                  
                    {open&&<Alert severity="error">{loginMsg}</Alert>}

                    {succesMsg && <Alert severity="success">{succesMsg}</Alert>}

                    <TextField
                        label="New Password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={handlePasswordChange}
                        error={Boolean(errorMsg)}
                        helperText={errorMsg}
                        fullWidth
                        margin="normal"
                        InputProps={{
                            endAdornment: (
                                <IconButton onClick={handleClickShowPassword}>
                                    {showPassword ? <MdOutlineVisibility /> : <MdOutlineVisibilityOff />}
                                </IconButton>
                            ),
                        }}
                    />

                    <TextField
                        label="Confirm Password"
                        type={showCfmPassword ? "text" : "password"}
                        value={passwordConfirm}
                        onChange={handlePasswordConfirmChange}
                        error={Boolean(errorMsgCfm)}
                        helperText={errorMsgCfm}
                        fullWidth
                        margin="normal"
                        InputProps={{
                            endAdornment: (
                                <IconButton onClick={handleClickShowCfmPassword}>
                                    {showCfmPassword ? <MdOutlineVisibility /> : <MdOutlineVisibilityOff />}
                                </IconButton>
                            ),
                        }}
                    />

                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={funcResetPassword}
                        disabled={Boolean(errorMsg) || Boolean(errorMsgCfm)}
                        sx={{ mt: 2 }}
                    >
                        Change Password
                    </Button>
                </Box>
            </Grid>
        </Grid>
    );
}

export default ResetPassword;
