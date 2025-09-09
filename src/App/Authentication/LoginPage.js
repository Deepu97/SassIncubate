// import React, { useState, useEffect } from "react";
// import "./Login.css";
// import { useNavigate } from "react-router-dom";
// import Snackbar from '@mui/material/Snackbar';
// import Alert from '@mui/material/Alert';
// import { Grid, TextField, Button, Checkbox, FormControlLabel } from '@mui/material';
// import { APILOGIN } from "../../services/APIServices";

// const LoginPage = (props) => {
//     const [loginMsg, setLoginMsg] = useState('');
//     const [state, setState] = useState({
//         open: false,
//         vertical: 'top',
//         horizontal: 'center',
//         msgType: ''
//     });
//     const ApiContext = "login";
//     const { vertical, horizontal, open, msgType } = state;
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const [remember, setRemember] = useState(false);
//     const navigate = useNavigate();

//     useEffect(() => {
//         const usernameR = localStorage.getItem('usernameR');
//         const passwordR = localStorage.getItem('passwordR');
//         const remember = localStorage.getItem('remember');
//         if (remember === 'true') {
//             setUsername(usernameR);
//             setPassword(passwordR);
//             setRemember(true);
//         }
//     }, []);

//     const handleUserChange = event => {
//         setUsername(event.target.value);
//     };

//     const handlePassChange = event => {
//         setPassword(event.target.value);
//     };

//     const handleChange = event => {
//         setRemember(event.target.checked);
//     };

//     const handleClick = (newState) => {
//         setState({ open: true, ...newState });
//     };

//     const handleClose = () => {
//         setState({ ...state, open: false });
//     };

//     async function funcLogin() {
//         // Remember username and password 
//         const data = { username, password, remember };
//         if (data.remember) {
//             localStorage.setItem("usernameR", data.username);
//             localStorage.setItem("passwordR", data.password);
//             localStorage.setItem("remember", data.remember);
//         } else {
//             localStorage.removeItem("usernameR");
//             localStorage.removeItem("passwordR");
//             localStorage.removeItem("remember");
//         }

//         try {
//             let resData = await APILOGIN(data, ApiContext);
//             handleClick({
//                 vertical: 'top',
//                 horizontal: 'center',
//                 msgType: 'success'
//             });
//             setLoginMsg("Logged In");
//             localStorage.setItem("token", resData.data.token);
//             localStorage.setItem("userName", resData.data.username);
//             localStorage.setItem("name", resData.data.name);
//             localStorage.setItem("userId", resData.data.id);
//             props.setToken(resData.data.token);
//         } catch (err) {
//             setLoginMsg("Login Failed! Please Recheck Your credentials.");
//             handleClick({
//                 vertical: 'top',
//                 horizontal: 'center',
//                 msgType: 'error'
//             });
//         }
//     }

//     return (
//         <Grid container justifyContent="center" alignItems="center" style={{ height: '100vh' }}>
//             <Snackbar
//                 anchorOrigin={{ vertical, horizontal }}
//                 open={open}
//                 onClose={handleClose}
//                 autoHideDuration={4000}
//             >
//                 <Alert severity={msgType}>{loginMsg}</Alert>
//             </Snackbar>
//             <Grid item xs={10} md={4} sm={6} style={{
//                 padding: "30px",
//                 backgroundColor: "#fff",
//                 borderRadius: "8px",
//                 border: "1px solid #c2c9d666",
//                 boxShadow:
//                     "rgba(9, 11, 17, 0.05) 0px 5px 15px 0px, rgba(19, 23, 32, 0.05) 0px 15px 35px -5px"
//             }}>
//                 <form onSubmit={(e) => {
//                     e.preventDefault();
//                     funcLogin();
//                 }}>
//                     <h2>Sign in</h2>
//                     <p>Don't have an account? Sign up</p>
//                     <TextField
//                         fullWidth
//                         label="User Name/Email Id"
//                         variant="outlined"
//                         margin="normal"
//                         value={username}
//                         onChange={handleUserChange}
//                         autoComplete="off"
//                     />
//                     <TextField
//                         fullWidth
//                         label="Password"
//                         type="password"
//                         variant="outlined"
//                         margin="normal"
//                         value={password}
//                         onChange={handlePassChange}
//                         autoComplete="new-password"
//                     />
//                     <FormControlLabel
//                         control={<Checkbox checked={remember} onChange={handleChange} />}
//                         label="Remember me?"
//                     />
//                     <Button fullWidth variant="contained" color="primary" type="submit">
//                         Login
//                     </Button>
//                     {/* <p style={{ textAlign: 'center', marginTop: '10px' }}>
//                         <Button color="secondary" onClick={() => navigate("/forgetPassword")}>
//                             Forget Password?
//                         </Button>
//                     </p> */}
//                 </form>
//             </Grid>
//         </Grid>
//     );
// };

// export default LoginPage;


import React, { useState, useEffect } from "react";
import { Grid, Box, Typography, TextField, Checkbox, Button, FormControlLabel, Snackbar, Alert } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { APILOGIN } from "../../services/APIServices";
import ThemeControls from "../../Component/ThemesControl/Config";

const LoginPage = (props) => {
    const { img, useStyles } = ThemeControls;
    const classes = useStyles();
    const [loginMsg, setLoginMsg] = useState();
    const [state, setState] = useState({
        open: false,
        vertical: 'top',
        horizontal: 'center',
        msgType: ''
    });
    const { vertical, horizontal, open, msgType } = state;
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [usernameError, setUsernameError] = useState(''); 
    const [passwordError, setPasswordError] = useState(''); 
    const navigate = useNavigate();

    useEffect(() => {
        const usernameR = localStorage.getItem('usernameR');
        const passwordR = localStorage.getItem('passwordR');
        const remember = localStorage.getItem('remember');
        if (remember === 'true') {
            setUsername(usernameR);
            setPassword(passwordR);
            setRemember(true);
        }
    }, []);

    const handleUserChange = (event) => {
        setUsername(event.target.value);
        if (event.target.value) {
            setUsernameError('')
            handleClose()
        };
    };

    const handlePassChange = (event) => {
        setPassword(event.target.value);
        if (event.target.value) {
            setPasswordError('');
            handleClose();
        }
    };

    const handleChange = () => {
        setRemember((current) => !current);
    };

    const forgetPasswordRoute = () => {
        navigate("/forgetPassword");
    };

    const handleClick = (newState) => {
        setState({ open: true, ...newState });
    };

    const handleClose = () => {
        setState({ ...state, open: false });
    };

    async function funcLogin() {
        const data = { username, password, remember };
        let valid = true;
        if (!password) {
            setLoginMsg("Password is required");
            handleClick({ vertical: 'top', horizontal: 'center', msgType: 'error' });
            valid = false;
        }
        if (!username) {
            setLoginMsg("Username is required");
            handleClick({ vertical: 'top', horizontal: 'center', msgType: 'error' });
            valid = false;
        }
      
        if (!valid) return;

        if (data.remember) {
            localStorage.setItem("usernameR", data.username);
            localStorage.setItem("passwordR", data.password);
            localStorage.setItem("remember", data.remember);
        } else {
            localStorage.removeItem("usernameR");
            localStorage.removeItem("passwordR");
            localStorage.removeItem("remember");
        }

        let resData = await APILOGIN(data, "login")
            .then(res => res)
            .catch(err => {
                setLoginMsg("Login Failed! Please recheck your credentials.");
                handleClick({ vertical: 'top', horizontal: 'center', msgType: 'error' });
            });

        if (resData) {
            handleClick({ vertical: 'top', horizontal: 'center', msgType: 'success' });
            setLoginMsg("Logged In");
            localStorage.setItem("token", resData.data.token);
            localStorage.setItem("userName", resData.data.username);
            localStorage.setItem("name", resData.data.name);
            localStorage.setItem("userId", resData.data.id);
            props.setToken(() => (resData.data.token));
        }
    }

    return (
        <React.Fragment>
            {/* <Snackbar
                anchorOrigin={{ vertical, horizontal }}
                open={open}
                onClose={handleClose}
                autoHideDuration={4000}
            >
                <Alert severity={msgType}>{loginMsg}</Alert>
            </Snackbar> */}
            <Grid container xs={12} md={4}>
                <Grid item xs={12} md={4} className=''>

                </Grid>
                <Grid item xs={12} md={4} className=''>

                </Grid>
            </Grid>
            <Grid container style={{ height: '100vh' }} className={classes.loginPage}>
                {/* Image Section */}
                <Grid item xs={12} md={4} className='leftSide'>
                    <Box textAlign="center">
                        <Typography variant="h4" gutterBottom>
                            Hi, Welcome back
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            More effectively with optimized workflows.
                        </Typography>
                        <img src={img?.LoginDashboard} alt="Login" style={{ maxWidth: '100%', height: 'auto', marginTop: '20px' }} />
                    </Box>
                </Grid>

                {/* Form Section */}
                <Grid item xs={12} md={8} className='rightSide'>
                    <Box width="100%" maxWidth={500} p={3}>
                        <Typography variant="h5" gutterBottom>
                            Sign in to your account
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                            Don’t have an account? <a>Get started</a>
                        </Typography>
                        <Alert severity="info">
                            Use <strong>demo@minimals.cc</strong> with password <strong>@demo1</strong>
                        </Alert>
                        {open && (
                            <Alert severity={msgType} onClose={handleClose}>
                                {loginMsg}
                            </Alert>
                        )}
                        <TextField
                            fullWidth
                            label="Email Address"
                            margin="normal"
                            variant="outlined"
                            value={username}
                            onChange={handleUserChange}
                            required
                        />
                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            margin="normal"
                            variant="outlined"
                            value={password}
                            onChange={handlePassChange}
                            required
                        />
                        <FormControlLabel
                            control={<Checkbox checked={remember} onChange={handleChange} />}
                            label="Remember me"
                        />
                        <Button
                            fullWidth
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={(e) => {
                                e.preventDefault();
                                funcLogin();
                            }}
                            style={{ marginTop: '16px' }}
                        >
                            Sign in
                        </Button>
                        <Button
                            fullWidth
                            color="secondary"
                            onClick={forgetPasswordRoute}
                            style={{ marginTop: '10px' }}
                        >
                            Forget Password?
                        </Button>
                    </Box>
                </Grid>
            </Grid>
        </React.Fragment>
    );
};

export default LoginPage;
