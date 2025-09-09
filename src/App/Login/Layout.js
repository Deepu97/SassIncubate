import React from "react";
import { Outlet } from "react-router-dom";
import { Grid, Box } from "@mui/material";
import logo from "../../images/LoginPage/logo.png";
import loginBg from "../../images/LoginPage/LoginBG.svg";
import "./styleLogin.css";

const FixedLayout = () => {
  return (
    <Grid container sx={{ height: "100vh", overflow: "hidden",
        backgroundImage: `url(${loginBg})`,
        backgroundSize: "cover",
        backgroundPosition: "start",
        display: "flex",
    }}
    >
    <Grid
        item
        xs={12}
        md={6}
        sx={{
          padding: "50px 80px",
        }}
      >
        <Box sx={{textAlign: "start",     marginTop: '40px',
    marginLeft: '45px'}}>
        <img src={logo} alt="Company Logo" width={180} /> 
        </Box>
        <Box width="100%" maxWidth={400} sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            width:'100%',
            height:'100%',
            marginLeft:6
        }}>
          <Outlet />
        </Box>
      </Grid>
      <Grid
        item
        xs={12}
        md={6}
        // sx={{
        //   backgroundImage: `url(${loginBg})`,
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        //   display: "flex",
        // //   flexDirection: "column",
        // //   alignItems: "center",
        //   justifyContent: "center",
        //   textAlign: "center",
        //   padding: 3,
        // }}
      >
        
      </Grid>
    </Grid>
  );
};

export default FixedLayout;
