/*!
 * React FormControl Library v3.6.0 for FormEngine
 * 
 * Copyright Gars Infotech Private Limited / Xio Infotech Private Limited Foundation and other contributors
 * Released under the MIT license
 * 
 * 
 * Date: 2022-03-02T17:08Z
 * Copyright (c) <2022> <Xio Infotech Private Limited>
 * The MIT License is not the only permissive license. Other well-known permissive licenses include: Apache 2.0, BSD.
 */
 import React from "react";
import TabPanel from "../TabsForm";
import ThemeControls from "../../Component/ThemesControl/Config";
import { FormJSONCreateContext } from "../../Component/FormJSONCreateContext";

//Tab Stepper 
import TabStepper from '../StepsForm';
import TabFormPart from '../ColumnFormSeparator';
import TabFormRow from '../RowForm';
import SearchForm from '../SearchForm';
function FormSection(props) {
  const {useStyles} = ThemeControls;
  const {contextJson} = React.useContext(FormJSONCreateContext);
  const classes = useStyles();

  return (
  <>
    { ( contextJson.xioFEConfig && contextJson.xioFEConfig.TabStyle &&  contextJson.xioFEConfig.TabStyle==="StepsForm")?<TabStepper contextClass={props.contextClasses}/>:
      ( contextJson.xioFEConfig && contextJson.xioFEConfig.TabStyle &&  contextJson.xioFEConfig.TabStyle==="ColumnFormSeparator")?<TabFormPart contextClass={props.contextClasses}/>:
      // ( contextJson.xioFEConfig && contextJson.xioFEConfig.TabStyle &&  contextJson.xioFEConfig.TabStyle==="CustomForm")?<CustomForm contextClass={props.contextClasses}/>:
      ( contextJson.xioFEConfig && contextJson.xioFEConfig.TabStyle &&  contextJson.xioFEConfig.TabStyle==="SearchForm")?<SearchForm contextClass={props.contextClasses}/>:
      ( contextJson.xioFEConfig && contextJson.xioFEConfig.TabStyle &&  contextJson.xioFEConfig.TabStyle==="RowForm")?<TabFormRow contextClass={props.contextClasses} formType={contextJson.xioFEConfig.TabStyle}/>:
      <TabPanel contextClass={props.contextClasses}/>}   
  </>
);
}

export default FormSection; 
