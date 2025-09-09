// import React, { useContext, useEffect, useState } from 'react'
// import { FormContext } from '../Component/Forms/FormContext';
// import { OutlinedInput, TextField, FormHelperText, InputLabel } from '@mui/material';
// import ThemeControls from "../Component/ThemesControl/Config";
// import elementValidation from '../Component/validation.js';
// import { MasterContext } from '../services/MasterContext';


// export default function Input(props) {
//   const { useStyle } = ThemeControls;
//   const classes = useStyle();

//   const required = null;
//   let { id, field_unique, field_option_src, field_flotFix, field_disabled_Edit, field_type, field_id, field_apipath, field_disabled, field_label, field_placeholder, field_value, field_options, field_helperText, field_minlength, field_maxlength, field_maxvalue, field_value_type, field_minvalue, field_error_msg_required, field_error_msg_minlength, field_error_msg_maxlength, field_error_msg_minvalue, field_error_msg_maxvalue, field_error_msg_uq, field_mandatory } = props;
//   const { handleChange } = useContext(FormContext)
//   const [fieldDisable, setFieldDisable] = useState(field_disabled);
//   const [fieldOptions, setFieldOptions] = React.useState(field_options);
//   let { masterData } = React.useContext(MasterContext);
//   const elementField = { id, field_unique, field_disabled_Edit, field_type, field_disabled, field_id, field_apipath, field_label, field_placeholder, field_value, field_options, field_helperText, field_minlength, field_maxlength, field_maxvalue, field_value_type, field_minvalue, field_error_msg_required, field_error_msg_minlength, field_error_msg_maxlength, field_error_msg_minvalue, field_error_msg_maxvalue, field_error_msg_uq, field_mandatory };
//   const [value, setValue] = React.useState(field_value);
//   const [attr, setAttr] = React.useState();

//   function handleBlur() {
//     elementValidation(elementField)
//   }

//   useEffect(() => {
//     if (typeof id === 'number' && field_disabled_Edit === 'yes' && field_value) {
//       setFieldDisable(true)
//     } else {
//       setFieldDisable(field_disabled)
//     }
//   }, [field_disabled, field_value]);



//   return (
//     <TextField className={classes.input}
//       {...attr}
//       id={field_id}
//       label={field_mandatory === "yes" ? field_label + '*' : field_label}
//       type={field_type}
//       value={value}
//       placeholder={field_placeholder ? field_placeholder : ''}
//       onChange={event => handleChange(field_id, {}, event.target.value)}
//       // error
//       disabled={fieldDisable}
//       inputProps={{ min: field_minvalue, max: field_maxvalue, minLength: field_minlength, maxLength: field_maxlength }}
//       onBlur={() => (handleBlur())}
//       helperText={field_helperText}
//     />
//   );
// }

import React, { useContext } from 'react';
import { FormContext } from '../Component/Forms/FormContext';
import { TextField } from '@mui/material';
import ThemeControls from '../Component/ThemesControl/Config';
import elementValidation from '../Component/validation.js';
import { MasterContext } from '../services/MasterContext';

export default function Input(props) {
  const { useStyle } = ThemeControls;
  const classes = useStyle();
  const { handleChange } = useContext(FormContext);
  const { masterData } = useContext(MasterContext);
console.log(props)
  const {
    id,
    field_disabled_Edit,
    field_type,
    field_id,
    field_disabled,
    field_label,
    field_placeholder,
    field_value,
    field_helperText,
    field_minlength,
    field_maxlength,
    field_maxvalue,
    field_minvalue,
    field_mandatory,
    rows
  } = props;


  return (
    <TextField
      className={classes.input}
      id={field_id}
      label={field_mandatory === "yes" ? `${field_label} *` : field_label}
      type={field_type}
      value={field_value}
      placeholder={field_placeholder || ''}
      onChange={(event) => handleChange(field_id, {}, event.target.value)}
      disabled={field_disabled}
      inputProps={{
        min: field_minvalue,
        max: field_maxvalue,
        minLength: field_minlength,
        maxLength: field_maxlength
      }}
      onBlur={() => elementValidation({ ...props })}
      error= {field_helperText?true:false}
      helperText={field_helperText}
      multiline
      rows={rows}
    />
  );
}
