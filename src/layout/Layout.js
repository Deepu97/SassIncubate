import React from "react";
import ThemeControls from "../Component/ThemesControl/Config.js";
import ModuleRoutes from "../routes/Routes.js";
import BreadcrumbsGrp from "../Component/BreadcrumbsGrp.js";
function MainSection() {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  return (
    <div className={classes.MainSection}>
      {/* <Header/> */}
      <BreadcrumbsGrp/>
      <div className="mainSection">
         <ModuleRoutes/>
      </div>
    </div>
  );
}
export default MainSection;
