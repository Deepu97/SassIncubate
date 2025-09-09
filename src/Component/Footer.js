import React from 'react';
import ThemeControls from "./ThemesControl/Config";
export default function Footer(){
   const {useStyles} = ThemeControls;
   const classes = useStyles();
    return(
       <div className={classes.footer}>
        <p>@ COPYRIGHT 2023. GLOBE TELESERVICES ALL RIGHTS RESERVED.</p>
       </div>
    )
 }