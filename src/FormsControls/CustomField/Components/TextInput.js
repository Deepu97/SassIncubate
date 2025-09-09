import React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import elementValidation from '../../../Component/validation.js';
import {InputLabel} from '@material-ui/core';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import  useStyles  from '../../FormControlsCss';


export default function Input(props){
  const classes = useStyles();
  let { id,field_type, field_id,field_apipath,field_disabled, field_label, field_placeholder, field_value, field_options,field_helperText,field_minlength,field_maxlength,field_maxvalue,field_value_type,field_minvalue,field_error_msg_required,field_error_msg_minlength,field_error_msg_maxlength,field_error_msg_minvalue,field_error_msg_maxvalue,field_error_msg_uq,field_mandatory } = props;
  const elementField = {id,field_type,field_disabled, field_id, field_label, field_placeholder, field_value, field_options,field_helperText,field_minlength,field_maxlength,field_maxvalue,field_value_type,field_minvalue,field_error_msg_required,field_error_msg_minlength,field_error_msg_maxlength,field_error_msg_minvalue,field_error_msg_maxvalue,field_error_msg_uq,field_mandatory };
  
  function handleBlur(){
        if(elementValidation(elementField)){
                props.ComponentHandleBlur()
        }
  }
  return(
    <React.Fragment>
    <div className={props.field_parent_class?classes[props.field_parent_class]:classes.inputroot} style={props.field_parent_style?props.field_parent_style:null}>
        <div style={{display:"flex"}}>
                        <InputLabel style={props.field_label_style?props.field_label_style:null} className={props.field_label_class?classes[props.field_label_class]:classes.label}  >{props.field_label}
                        </InputLabel>
                        
                        {props.field_mandatory==="yes"?
                                <span 
                                    style={{
                                            fontSize: "18px",
                                            color: "#d71729",
                                            fontWeight: "400",
                                            lineHeight: "20px",
                                            transform: "translateY(-2px)"
                                        }}>
                                *
                                </span>
                            :
                                null
                        }
        </div>
                        <OutlinedInput className={classes.input}
                                id = {props.field_id}
                                type={props.field_type}
                                value={props.field_value}
                                placeholder={props.field_placeholder ? props.field_placeholder : ''} 
                                onChange={event => props.ComponentHandleChange(props.field_id,event.target.value)}
                                error
                                disabled={props.field_disabled}
                                inputProps={{  min:props.field_minvalue, max:props.field_maxvalue, minLength:props.field_minlength, maxLength: props.field_maxlength}}
                                onBlur={()=>(handleBlur())}
                        />

                        <FormHelperText>{props.field_helperText||elementField.field_helperText}</FormHelperText>
    </div>  
    </React.Fragment>
  )
}