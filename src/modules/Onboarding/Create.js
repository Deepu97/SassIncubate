import React from "react";

import FormScopeDefiner from "../../Component/Forms/FormScopeDefiner";
import { FormJSONCreateContext } from '../../Component/FormJSONCreateContext.js';
import ThemeControls from "../../Component/ThemesControl/Config";
import contextJson from './masterJson.json';
import fieldsData from './viewTableColumn.json';


function Create({close}) {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const contextClasses = classes.topSpace;
  const contextObjective = "create";
  const apiContextObj = fieldsData.config;
  let sideImageData = {};

  Object.keys(contextJson).forEach((key, index) => {
    if (key !== "xioFEConfig") {
      contextJson[key].fields.map((field) => {
        if (field.field_type === "custom") {
          field.field_value = "{}";
        } else if (field.field_type !== "hidden" && field.field_default_value) {
          field.field_value = field.field_default_value
          field.id = ""
        } else {
          field.field_value = "";
          field.id = "";
        }
        return field; // <-- add this return statement
      });

      // =---sideIMage---dataAssing--->
      if (contextJson['xioFEConfig'] && contextJson['xioFEConfig'].sideImageData) {
        sideImageData = contextJson['xioFEConfig'].sideImageData;
      }
    }
  });


  return (
   <>
   <FormScopeDefiner value={{ contextJson, apiContextObj,   contextClasses, contextObjective, close }}/>
   </>
  )
}

export default Create;
