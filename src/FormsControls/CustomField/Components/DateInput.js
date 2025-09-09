import React from 'react'
import OutlinedInput from '@mui/material/OutlinedInput';
import {InputLabel} from '@material-ui/core';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import  useStyles  from '../../FormControlsCss';
import elementValidate from '../../../Component/validation';

export default function DatePicker(props) {
  const classes = useStyles();
  let { id,field_type, field_id,field_apipath,field_disabled, field_label, field_placeholder, field_value, field_options,field_helperText,field_minlength,field_maxlength,field_maxvalue,field_value_type,field_minvalue,field_error_msg_required,field_error_msg_minlength,field_error_msg_maxlength,field_error_msg_minvalue,field_error_msg_maxvalue,field_error_msg_uq,field_mandatory } = props;
  const elementField = {id,field_type,field_disabled, field_id, field_label, field_placeholder, field_value, field_options,field_helperText,field_minlength,field_maxlength,field_maxvalue,field_value_type,field_minvalue,field_error_msg_required,field_error_msg_minlength,field_error_msg_maxlength,field_error_msg_minvalue,field_error_msg_maxvalue,field_error_msg_uq,field_mandatory };
  
  var dd_mm_yyy_format = /^(0?[1-9]|[12][0-9]|3[01])[\/\-](0?[1-9]|1[012])[\/\-]\d{4}$/;
  var yyyy_mmm_dd_format = /^\d{4}\-(0[1-9]|1[012])\-(0[1-9]|[12][0-9]|3[01])$/;
  var minDate;
  if(field_value){
    if(!yyyy_mmm_dd_format.test(field_value)){
      field_value = field_value.split('-').reverse().join('-');
    }else{
      field_value = field_value;
    }
  }
  if(field_minvalue==="disablePast"){
    minDate=new Date().toISOString().split('T')[0];
  }else if(field_minvalue!=="disablePast"){
      minDate=field_minvalue; 
  }


  React.useEffect(()=>{
    if(field_minvalue==="disablePast"){
      minDate=new Date().toISOString().split('T')[0];
      if(!field_value){
        props.ComponentHandleChange(field_id,today);
      }else{
        let mDate = new Date(minDate);
        let vDate = new Date(field_value);
        if(vDate<mDate){
        props.ComponentHandleChange(field_id,minDate);
        }else{
          props.ComponentHandleChange(field_id,field_value);
        }
      }
    }else if(field_minvalue!=="disablePast"){
        let mDate = new Date(field_minvalue);
        let vDate = new Date(field_value);
        if(field_value)
            {
                if(vDate<mDate){
                props.ComponentHandleChange(field_id,field_minvalue);
                }else{
                  props.ComponentHandleChange(field_id,field_value);
                }
            }
          else{
                  // props.ComponentHandleChange(field_id,{},field_minvalue);
          }
    }
  },[]);
  var today = new Date();
  var dd = String(today.getDate()).padStart(2, '0');
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  //January is 0!
  var yyyy = today.getFullYear();
  today = yyyy + '-' + mm + '-' + dd;
  // today = dd + '-' + mm + '-' + yyyy;
  
  

  const field = {
      field_id:props.field_id,
      field_type:props.field_type,
      field_value:props.field_value,
      field_helperText:props.field_helperText,
      field_minlength:props.field_minlength,
      field_maxlength:props.field_maxlength,
      field_minvalue:props.field_minvalue,
      field_maxvalue:props.field_maxvalue,
      field_value_type:props.field_value_type,
      field_mandatory:props.field_mandatory,
      field_label:props.field_label,
      field_error_msg_minvalue:props.field_error_msg_minvalue
    }
  function handleBlur(){
    if(!elementValidate(field)){
      if(field_minvalue==="disablePast"){
        minDate=new Date().toISOString().split('T')[0];
        if(!field_value){
          props.ComponentHandleChange(field_id,{},today);
        }else{
          let mDate = new Date(minDate);
          let vDate = new Date(field_value);
          if(vDate<mDate){
          props.ComponentHandleChange(field_id,minDate);
          }else{
            props.ComponentHandleChange(field_id,field_value);
          }
        }
      }else if(field_minvalue!=="disablePast"){
          let mDate = new Date(field_minvalue);
          let vDate = new Date(field_value);
          if(field_value)
            {
                if(vDate<mDate){
                props.ComponentHandleChange(field_id,field_minvalue);
                }else{
                  props.ComponentHandleChange(field_id,field_value);
                }
            }
          else{
                  // props.ComponentHandleChange(field_id,{},field_minvalue);
          }
      }
      } 
    if(elementValidate(elementField)){
        props.ComponentHandleBlur()
    }
  }
  return (

    <div className={classes.inputroot}>
     <div style={{display:"flex"}}>
    <InputLabel className={classes.label}>{field_label}</InputLabel>{field_mandatory==="yes"?<span 
    style={{fontSize: "18px",
    color: "#d71729",
    fontWeight: "400",
    lineHeight: "20px",
    transform: "translateY(-2px)"}}>*</span>:null}
    </div>
      <OutlinedInput className={classes.input}
        id={props.field_id}
        type='date'
        value={props.field_value}
        onChange={event => props.ComponentHandleChange(field_id,event.target.value)}
        onBlur={handleBlur}
        disabled={props.field_disabled}
        inputProps={{  min:props.minDate}}
        defaultValue={today}
      />
      {field.field_helperText&&field.field_helperText!==""?<FormHelperText>{field.field_helperText}</FormHelperText>:null}
      {<FormHelperText></FormHelperText>}
    </div>
  );
}
