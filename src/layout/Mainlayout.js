import React from "react";
import AdminSideMenu from "../Component/Sidebar/AdminSideMenu";
import ThemeControls from "../Component/ThemesControl/Config";
import Layout from "./Layout";
import { createTheme } from "@mui/material";
import Header from "../Component/Header/Index";


function Mainlayout() {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  return (
    <>
    <Header/>
    <div className={classes.mainBox}>
       <AdminSideMenu/>
      <Layout />
    </div>
    </>
  );
}


export default Mainlayout;