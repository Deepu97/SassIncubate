import TextInput from './Components/TextInput';
import DateInput from './Components/DateInput';
import MultilineTextInput from './Components/MultilineTextInput';
import React from 'react';
import { SwipeRight } from '@mui/icons-material';
export const  ComponentList = {
    TextInput,
    DateInput,
    MultilineTextInput,
}

export function handleChange(){

}

export function RenderField(props) {

    switch(props.field_type){
        case "text":
            return (
                <React.Fragment>
                    <ComponentList.TextInput
                        ComponentHandleChange={props.ComponentHandleChange}
                        ComponentHandleBlur={props.ComponentHandleBlur}
                        field_id={props.field_id}
                        field_parent_class={props.field_parent_class}
                        field_parent_style={props.field_parent_style}
                        field_label_class={props.field_label_class}
                        field_label_style={props.field_label_style}
                        field_self_class={props.field_self_class}
                        field_self_style={props.field_self_style}
                        id={props.id}
                        field_apipath={props.field_apipath}
                        field_pastDisable={props.field_pastDisable}
                        field_disabled={props.field_disabled}
                        field_label={props.field_label}
                        field_type={props.field_type}
                        field_placeholder={props.field_placeholder}
                        field_value={props.field_value}
                        field_helperText={props.field_helperText}
                        field_minlength = {props.field_minlength}
                        field_maxlength = {props.field_maxlength}
                        field_maxvalue = {props.field_maxvalue}
                        field_minvalue ={props.field_minvalue}
                        field_value_type = {props.field_value_type}
                        field_error_msg_maxlength={props.field_error_msg_maxlength}
                        field_error_msg_minvalue={props.field_error_msg_minvalue}
                        field_error_msg_maxvalue={props.field_error_msg_maxvalue}
                        field_error_msg_minlength={props.field_error_msg_minlength}
                        field_error_msg_required={props.field_error_msg_required}
                        field_error_msg_uq={props.field_error_msg_uq}
                        field_mandatory={props.field_mandatory}
                    />
                </React.Fragment>
            )
        case "date":
            return (
                <React.Fragment>
                    <ComponentList.DateInput
                        ComponentHandleChange={props.ComponentHandleChange}
                        ComponentHandleBlur={props.ComponentHandleBlur}
                        field_id={props.field_id}
                        field_parent_class={props.field_parent_class}
                        field_parent_style={props.field_parent_style}
                        field_label_class={props.field_label_class}
                        field_label_style={props.field_label_style}
                        field_self_class={props.field_self_class}
                        field_self_style={props.field_self_style}
                        id={props.id}
                        field_apipath={props.field_apipath}
                        field_pastDisable={props.field_pastDisable}
                        field_disabled={props.field_disabled}
                        field_label={props.field_label}
                        field_type={props.field_type}
                        field_placeholder={props.field_placeholder}
                        field_value={props.field_value}
                        field_helperText={props.field_helperText}
                        field_minlength = {props.field_minlength}
                        field_maxlength = {props.field_maxlength}
                        field_maxvalue = {props.field_maxvalue}
                        field_minvalue ={props.field_minvalue}
                        field_value_type = {props.field_value_type}
                        field_error_msg_maxlength={props.field_error_msg_maxlength}
                        field_error_msg_minvalue={props.field_error_msg_minvalue}
                        field_error_msg_maxvalue={props.field_error_msg_maxvalue}
                        field_error_msg_minlength={props.field_error_msg_minlength}
                        field_error_msg_required={props.field_error_msg_required}
                        field_error_msg_uq={props.field_error_msg_uq}
                        field_mandatory={props.field_mandatory}
                    />
                </React.Fragment>
            )
        case "multilineText":
            return (
                <React.Fragment>
                    <ComponentList.MultilineTextInput
                        ComponentHandleChange={props.ComponentHandleChange}
                        ComponentHandleBlur={props.ComponentHandleBlur}
                        field_id={props.field_id}
                        field_parent_class={props.field_parent_class}
                        field_parent_style={props.field_parent_style}
                        field_label_class={props.field_label_class}
                        field_label_style={props.field_label_style}
                        field_self_class={props.field_self_class}
                        field_self_style={props.field_self_style}
                        id={props.id}
                        field_apipath={props.field_apipath}
                        field_pastDisable={props.field_pastDisable}
                        field_disabled={props.field_disabled}
                        field_label={props.field_label}
                        field_type={props.field_type}
                        field_placeholder={props.field_placeholder}
                        field_value={props.field_value}
                        field_helperText={props.field_helperText}
                        field_minlength = {props.field_minlength}
                        field_maxlength = {props.field_maxlength}
                        field_maxvalue = {props.field_maxvalue}
                        field_minvalue ={props.field_minvalue}
                        field_value_type = {props.field_value_type}
                        field_error_msg_maxlength={props.field_error_msg_maxlength}
                        field_error_msg_minvalue={props.field_error_msg_minvalue}
                        field_error_msg_maxvalue={props.field_error_msg_maxvalue}
                        field_error_msg_minlength={props.field_error_msg_minlength}
                        field_error_msg_required={props.field_error_msg_required}
                        field_error_msg_uq={props.field_error_msg_uq}
                        field_mandatory={props.field_mandatory}
                    />
                </React.Fragment>
            )
        case "number":
            <React.Fragment>
                <ComponentList.Number
                    ComponentHandleChange={props.ComponentHandleChange}
                    ComponentHandleBlur={props.ComponentHandleBlur}
                    field_id={props.field_id}
                    field_parent_class={props.field_parent_class}
                    field_parent_style={props.field_parent_style}
                    field_label_class={props.field_label_class}
                    field_label_style={props.field_label_style}
                    field_self_class={props.field_self_class}
                    field_self_style={props.field_self_style}
                    id={props.id}
                    field_apipath={props.field_apipath}
                    field_pastDisable={props.field_pastDisable}
                    field_disabled={props.field_disabled}
                    field_label={props.field_label}
                    field_type={props.field_type}
                    field_placeholder={props.field_placeholder}
                    field_value={props.field_value}
                    field_helperText={props.field_helperText}
                    field_minlength = {props.field_minlength}
                    field_maxlength = {props.field_maxlength}
                    field_maxvalue = {props.field_maxvalue}
                    field_minvalue ={props.field_minvalue}
                    field_value_type = {props.field_value_type}
                    field_error_msg_maxlength={props.field_error_msg_maxlength}
                    field_error_msg_minvalue={props.field_error_msg_minvalue}
                    field_error_msg_maxvalue={props.field_error_msg_maxvalue}
                    field_error_msg_minlength={props.field_error_msg_minlength}
                    field_error_msg_required={props.field_error_msg_required}
                    field_error_msg_uq={props.field_error_msg_uq}
                    field_mandatory={props.field_mandatory}
                />
            </React.Fragment>
        default:
            return (
                <React.Fragment>
                    <ComponentList.TextInput
                        ComponentHandleChange={props.ComponentHandleChange}
                        ComponentHandleBlur={props.ComponentHandleBlur}
                        field_id={props.field_id}
                        field_parent_class={props.field_parent_class}
                        field_parent_style={props.field_parent_style}
                        field_label_class={props.field_label_class}
                        field_label_style={props.field_label_style}
                        field_self_class={props.field_self_class}
                        field_self_style={props.field_self_style}
                        id={props.id}
                        field_apipath={props.field_apipath}
                        field_pastDisable={props.field_pastDisable}
                        field_disabled={props.field_disabled}
                        field_label={props.field_label}
                        field_type={props.field_type}
                        field_placeholder={props.field_placeholder}
                        field_value={props.field_value}
                        field_helperText={props.field_helperText}
                        field_minlength = {props.field_minlength}
                        field_maxlength = {props.field_maxlength}
                        field_maxvalue = {props.field_maxvalue}
                        field_minvalue ={props.field_minvalue}
                        field_value_type = {props.field_value_type}
                        field_error_msg_maxlength={props.field_error_msg_maxlength}
                        field_error_msg_minvalue={props.field_error_msg_minvalue}
                        field_error_msg_maxvalue={props.field_error_msg_maxvalue}
                        field_error_msg_minlength={props.field_error_msg_minlength}
                        field_error_msg_required={props.field_error_msg_required}
                        field_error_msg_uq={props.field_error_msg_uq}
                        field_mandatory={props.field_mandatory}
                    />
                </React.Fragment>
            )
    }
}
