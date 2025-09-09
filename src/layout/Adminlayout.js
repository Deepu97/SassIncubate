import React from "react";
import SideMenu from "../Component/Sidebar/SideMenu";
import ThemeControls from "../Component/ThemesControl/Config";
import Layout from "./Layout";
import { createTheme } from "@mui/material";
import Header from "../Component/Header/Index";


function Adminlayout() {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  return (
    <>
    <Header/>
    <div className={classes.mainBox}>
      <SideMenu/>
      {/* <Layout /> */}
    </div>
    </>
  );
}


export default Adminlayout;