// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { TextField, Button, IconButton, Alert} from "@mui/material";
// import { Box, Typography, Link } from "@mui/material";
// import { Visibility, VisibilityOff, Email, Lock, Send } from "@mui/icons-material";
// import { APILOGIN } from "../../services/APIServices";


// function LoginPage({ settingT }) {
//     const navigate = useNavigate();
//     // const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const [remember, setRemember] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);
//     const [error, setError] = useState({ username: false, password: false });
//     const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "error" });

//     useEffect(() => {
//         const storedData = localStorage.getItem("rememberData");
    
//         if (storedData) {
//             const { username, password, remember } = JSON.parse(storedData);
//             setUsername(username || "");
//             setPassword(password || "");
//             setRemember(remember);
//         }
//     }, []);
    

//     const validate = () => {
//         let isValid = true;
//         let newErrors = { username: false, password: false };

//         if (!username || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(username)) {
//             newErrors.username = true;
//             isValid = false;
//         }
//         if (!password || password.length < 6) {
//             newErrors.password = true;
//             isValid = false;
//         }

//         setError(newErrors);
//         return isValid;
//     };

//     const handleLogin = async () => {
//         if (!validate()) return;
//         localStorage.setItem("token", "fsadfjgfgfjadsfghadsgf");
//                 navigate("/")
//                 settingT('fsadfjgfgfjadsfghadsgf');

//         if (remember) {
//             const rememberData = {
//                 username: username,
//                 password: password,
//                 remember: true
//             };
//             localStorage.setItem("rememberData", JSON.stringify(rememberData));
//         } else {
//             localStorage.removeItem("rememberData");
//         }
        

//         try {
//             const response = await APILOGIN({ username, password });
//             if(response.status==="success"){
//                 setSnackbar({ open: true, message: "Login Successful!", severity: "success" });
//                 localStorage.setItem("token", response.data.token);
//                 navigate("/login")
//             }
//             settingT(response.data.token);
//         } catch (error) {
//             setSnackbar({ open: true, message: "Login Failed! Please check your credentials.", severity: "error" });
//         }
//     };

//     return (
//         <div className="login-main">
//             <Box className="login-heading">
//                 <Typography variant="h5">Sign in to your account</Typography>
//                 <Typography variant="body2">
//                     Don’t have an account?{" "}
//                     <Link onClick={() => navigate("/signUp")} underline="hover">
//                         Get started
//                     </Link>
//                 </Typography>
//             </Box>
//             <div className="login-form">
//             {snackbar?.open&&<Alert severity={snackbar.severity}>{snackbar.message}</Alert>}
//                 <TextField
//                     fullWidth
//                     label="Email"
//                     variant="outlined"
//                     value={username}
//                     onChange={(e) => setUsername(e.target.value)}
//                     error={error.username}
//                     helperText={error.username ? "Enter a valid email" : ""}
//                     InputProps={{
//                         endAdornment: <Email color={error.username ? "error" : "inherit"} />,
//                     }}
//                     margin="dense"
//                 />
//                 <TextField
//                     fullWidth
//                     label="Password"
//                     variant="outlined"
//                     type={showPassword ? "text" : "password"}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     error={error.password}
//                     helperText={error.password ? "Password must be at least 6 characters" : ""}
//                     InputProps={{
//                         endAdornment: (
//                             <IconButton onClick={() => setShowPassword(!showPassword)}>
//                                 {showPassword ? <VisibilityOff /> : <Visibility />}
//                             </IconButton>
//                         ),
//                     }}
//                     margin="dense"
//                 />
//                 <Link className="forget" href="/forgetPassword" underline="hover">
//                 Forgot Password?
//                     </Link>
//                 <Button fullWidth variant="contained" color="primary" onClick={handleLogin}>
//                     Login
//                 </Button>
//             </div>
//         </div>
//     );
// }

// export default LoginPage;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, IconButton, Alert, Box, Typography, Link } from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { APILOGIN } from "../../services/APIServices";
import { useAuth } from "../AuthContext";

function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState({ username: false, password: false });
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "error" });

    useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("rememberData") || "{}");
        if (storedData.remember) {
            setUsername(storedData.username);
            setPassword(storedData.password);
            setRemember(true);
        }
    }, []);

    const validate = () => {
        let isValid = true;
        let newErrors = { username: false, password: false };

        if (!username || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(username)) {
            newErrors.username = true;
            isValid = false;
        }
        if (!password || password.length < 6) {
            newErrors.password = true;
            isValid = false;
        }

        setError(newErrors);
        return isValid;
    };

    const handleLogin = async () => {
        if (!validate()) return;

        try {
            const response = await APILOGIN("login",{ username, password });
            if (response.code === "SUCCESS") {
                // const {token, username, name, id}= response.data
                login(response.data.token);
                localStorage.setItem("userData", JSON.stringify(response?.data));
                if (remember) {
                    localStorage.setItem("rememberData", JSON.stringify({ username, password, remember: true }));
                } else {
                    localStorage.removeItem("rememberData");
                }
                navigate("/");
            } else {
                setSnackbar({ open: true, message: "Invalid credentials!", severity: "error" });
            }
        } catch (error) {
            setSnackbar({ open: true, message: "Login Failed!", severity: "error" });
        }
    };

    return (
        <div className="login-main">
            <Box className="login-heading">
                <Typography variant="h5">Sign in to your account</Typography>
                <Typography variant="body2">
                    Don’t have an account?{" "}
                    <Link onClick={() => navigate("/signUp")} underline="hover">
                        Get started
                    </Link>
                </Typography>
            </Box>
            <div className="login-form">
                {snackbar.open && <Alert severity={snackbar.severity}>{snackbar.message}</Alert>}
                <TextField
                    fullWidth
                    label="Email"
                    variant="outlined"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    error={error.username}
                    helperText={error.username ? "Enter a valid email" : ""}
                    InputProps={{ endAdornment: <Email color={error.username ? "error" : "inherit"} /> }}
                    margin="dense"
                />
                <TextField
                    fullWidth
                    label="Password"
                    variant="outlined"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={error.password}
                    helperText={error.password ? "Password must be at least 6 characters" : ""}
                    InputProps={{
                        endAdornment: (
                            <IconButton onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        ),
                    }}
                    margin="dense"
                />
                <Link className="forget" href="/forgetPassword" underline="hover">
                    Forgot Password?
                </Link>
                <Button fullWidth variant="contained" color="primary" onClick={handleLogin}>
                    Login
                </Button>
            </div>
        </div>
    );
}

export default LoginPage;

