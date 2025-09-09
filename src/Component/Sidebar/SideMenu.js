import React, { useRef, useEffect } from "react";
// //imports
import { Typography } from "@mui/material";
import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import ThemeControls from "../ThemesControl/Config";
import MenuRender from "./MenuRender";
import { SideMenuJson } from "../../modules/AdminMenu"

//icons imports
// import { ReactComponent as DrawerFooterSVG } from "../images/svgicon/personal_setting.svg";

export default function SideMenu() {
  const { useStyles, img } = ThemeControls;
  const classes = useStyles();
  const ref = useRef();
  const [isSideMenuOpen, setSideMenuOpen] = React.useState(false);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setSideMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSideMenuToggle = () => {
    setSideMenuOpen(!isSideMenuOpen);
  };

  return (
    <>
      <div ref={ref} className={classes.sideMenu}>
        <div className="scrollbar-container">
            <MenuRender menuJson={SideMenuJson} sideMenuOpen={handleSideMenuToggle} />
        </div>
       
      </div>
    </>
  );
};


