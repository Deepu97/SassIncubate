import React from 'react'
import Controls from './Control'
// const Element = ({ field: { id, field_render, field_history, fields, field_context, field_unique, field_disabled_Edit, required_column, field_password_length, field_password_pattern, field_SpecialCharacter, url, preview, field_apipath, field_aline, acceptfile, field_import_css, field_script_src, field_parent_class, field_self_style, field_self_class, field_label_style, field_label_class, field_parent_style, field_type, field_style, field_action, field_id, field_label,
//     field_check_label, field_keyValue, field_placeholder, field_disabled, field_SearchValue, field_value, field_qrCodeDoamin, field_option, field_options,
//     field_helperText, field_minlength, field_maxlength, field_maxvalue, field_value_type,
//     field_minvalue, field_error_msg_required, field_error_msg_minlength, field_error_msg_maxlength,
//     field_error_msg_minvalue, field_pastDisable, field_error_msg_maxvalue, field_error_msg_uq, field_mandatory, field_option_src
// } }) => {
//     switch (field_type) {
//         case 'button':
//             return (<Controls.Button
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 ButtonName={field_label}
//                 ButtonStyle={field_style}
//                 type={field_action}
//                 field_label={field_label}
//                 field_type={field_type}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}

//             />)

//         case 'uploadFileExcel':
//             return (<Controls.UploadFileExcel
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 ButtonName={field_label}
//                 ButtonStyle={field_style}
//                 type={field_action}
//                 acceptfile={acceptfile}
//                 required_column={required_column}
//                 url={url}
//                 preview={preview}
//                 field_label={field_label}
//                 field_type={field_type}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//             />)
//         case 'dragUpload':
//             return (<Controls.DragFileUpload
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 ButtonName={field_label}
//                 ButtonStyle={field_style}
//                 type={field_action}
//                 acceptfile={acceptfile}
//                 required_column={required_column}
//                 url={url}
//                 preview={preview}
//                 field_label={field_label}
//                 field_type={field_type}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//             />)
//         case 'text':
//             return (<Controls.Input
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 id={id}
//                 field_unique={field_unique}
//                 field_disabled_Edit={field_disabled_Edit}
//                 field_apipath={field_apipath}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_label={field_label}
//                 field_type={field_type}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//             />)
//         case 'email':
//             return (<Controls.Input
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 id={id}
//                 field_unique={field_unique}
//                 field_disabled_Edit={field_disabled_Edit}
//                 field_apipath={field_apipath}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_label={field_label}
//                 field_type={field_type}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//             />)
//         case 'number':
//             return (<Controls.Input
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 id={id}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_label={field_label}
//                 field_type={field_type}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//             />)
//         case 'password':
//             return (<Controls.PasswordInput
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_type={field_type}
//                 field_label={field_label}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_password_length={field_password_length}
//                 field_password_pattern={field_password_pattern}
//                 field_SpecialCharacter={field_SpecialCharacter}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory} />)

//         case 'select':
//             return (<Controls.Select
//                 field_id={field_id}
//                 id={id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_type={field_type}
//                 field_apipath={field_apipath}
//                 fields={fields}
//                 field_history={field_history}
//                 field_disabled_Edit={field_disabled_Edit}
//                 field_label={field_label}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//                 field_options={field_options}
//                 field_option_src={field_option_src}
//             // onBlur = {handleBlur}
//             />)
//         case 'checkBoxList':
//             return (<Controls.CheckBoxList
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_type={field_type}
//                 field_label={field_label}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//                 field_options={field_options}
//                 field_option_src={field_option_src}
//             // onBlur = {handleBlur}
//             />)
//         case 'checkbox':
//             return (<Controls.Checkbox
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_type={field_type}
//                 field_label={field_label}
//                 field_check_label={field_check_label}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//             // onBlur = {handleBlur}
//             />)
//         case 'radio':
//             return (<Controls.RadioGroup
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_type={field_type}
//                 field_aline={field_aline}
//                 field_label={field_label}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}
//                 field_options={field_options}
//                 field_option_src={field_option_src}
//             // onBlur = {handleBlur}
//             />)
//         case 'date':
//             return (<Controls.DatePicker
//                 field_id={field_id}
//                 field_parent_class={field_parent_class}
//                 field_parent_style={field_parent_style}
//                 field_label_class={field_label_class}
//                 field_label_style={field_label_style}
//                 field_self_class={field_self_class}
//                 field_self_style={field_self_style}
//                 field_pastDisable={field_pastDisable}
//                 field_disabled={field_disabled}
//                 field_type={field_type}
//                 field_label={field_label}
//                 field_placeholder={field_placeholder}
//                 field_value={field_value}
//                 field_helperText={field_helperText}
//                 field_minlength={field_minlength}
//                 field_maxlength={field_maxlength}
//                 field_maxvalue={field_maxvalue}
//                 field_minvalue={field_minvalue}
//                 field_value_type={field_value_type}
//                 field_error_msg_maxlength={field_error_msg_maxlength}
//                 field_error_msg_minvalue={field_error_msg_minvalue}
//                 field_error_msg_maxvalue={field_error_msg_maxvalue}
//                 field_error_msg_minlength={field_error_msg_minlength}
//                 field_error_msg_required={field_error_msg_required}
//                 field_error_msg_uq={field_error_msg_uq}
//                 field_mandatory={field_mandatory}

//             />)

//         default:
//             return null;
//     }


// }

const Element = ({ field }) => {
    if (!field) {
      console.warn("Field is undefined in Element");
      return null;
    }
  
    switch (field.field_type) {
      case 'button':
        return <Controls.Button {...field} />;
      
      case 'text':
      case 'email':
      case 'number':
        return <Controls.Input {...field} />;
      
      case 'multiline':
        return <Controls.Input {...field} rows={4} />; // Only pass required props
      
      case 'select':
        return <Controls.Select {...field} />;
  
      case 'searchableSelect':
        return <Controls.SearchableSelect {...field} />;
  
      case 'multiselect':
        return <Controls.MultiSelect {...field} />;
      
      case 'checkbox':
        return <Controls.Checkbox {...field} />;
      
      case 'radio':
        return <Controls.RadioButton {...field} />;
  
      case 'date':
      case 'dateTime':
      case 'dateRange':
      case 'dateTimeRange':
        return <Controls.DatePicker {...field} />;
  
      case 'time':
        return <Controls.TimePicker {...field} />;
  
      case 'switch':
        return <Controls.Switch {...field} />;

      case 'dragFile':
        return <Controls.DragFileUpload {...field} />;
      
      default:
        return null;
    }
  };
  
  
  export default Element