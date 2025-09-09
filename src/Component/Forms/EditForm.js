import React, { useEffect, useState } from "react";
import { APIGET } from '../../services/APIServices';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from "react-router-dom";
import ThemeControls from "../ThemesControl/Config";
import FormScopeDefiner from "./FormScopeDefiner";
import { CgChevronDoubleLeft } from "react-icons/cg";
const apiContextVar='';
function EditForm(props) {
  const { contextJson,close, rowData, apiContextObj} = props;
  const { useStyles } = ThemeControls;
  const classes = useStyles();

  const contextObjective = "update";

  useEffect(() => {
   if(rowData){
    Object.keys(contextJson).forEach((key, index) => {
      if (key !== "xioFEConfig") {
        contextJson[key].fields.map((field) => {
          field.field_value=rowData[field.field_id]
          return field; 
        });
  
      }
    });
  
   }
  }, []);


  return (
    <>
    <FormScopeDefiner value={{close, contextJson, apiContextObj,  contextObjective, rowData }}></FormScopeDefiner>
      {/* <div className={classes.close}>
        <CloseIcon onClick={close} />
        <h4>Edit {apiContextObj?.contextHeading}</h4>
      </div>
      <div className={classes.preview}>
      <div className={classes.pt}>
            <FormScopeDefiner value={{ contextJson, apiContextObj,  contextObjective, rowData }}></FormScopeDefiner>
          </div>
      </div> */}
    </>
  );
}

export default EditForm;
