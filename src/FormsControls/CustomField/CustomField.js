import React, { useContext, useEffect, useState } from 'react'
import { FormContext } from '../../Component/Forms/FormContext';
// import FormControl from '@mui/material/FormControl';
import {InputLabel} from '@material-ui/core';
import FormControl from '@mui/material/FormControl';

import {RenderField} from './FieldControl';
// import CustomInputText from './CustomInputText';

import FormHelperText from '@mui/material/FormHelperText';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '../Button';
import Checkbox from '@mui/material/Checkbox';
import  useStyles  from '../FormControlsCss';
import OutlinedInput from '@mui/material/OutlinedInput';
import Switchlabel from '../Switchlabel';
// import { Element } from 'formiojs/types/element';
// import Input from './Input';

//form context
// import {FormJSONCreateContext} from '../Component/FormJSONCreateContext';

//Validation 
import  elementValidation from '../../Component/validation';



function StrtoJSON(strObj){
  if(typeof(strObj)!=="string"){
    return {strObj}
  }
  else{
      return StrtoJSON(JSON.parse(strObj));
  }
}  


export default function CustomFieldTextBox(props) {
const [helperTextStr,setHelperTextStr] = React.useState('');
const [error,setError] = React.useState();
   let field = props;
   const {handleChange } = React.useContext(FormContext);
   const [f,setF] = React.useState(true);
   const [field_value_object,setFieldValueObject] = React.useState();
   const [createdComponents,setCreatedComponents] = React.useState(StrtoJSON(props.field_value).strObj);
   var fieldCount=0;
   const [fieldLabel,setFieldLabel] = React.useState('');
   const [fieldType,setFieldType]=React.useState('');
   const [mandatoryState,setMandatoryState] = React.useState(false);
  function forceUpdate(){
    setF(!(f));
  }
  function ComponentHandleChange(_id,valueStr){
    let temp = field_value_object;
    temp.fields.map((field,index)=>{
      if(field.field_id === _id){
          field.field_value = valueStr;
          setFieldValueObject(temp);
          forceUpdate();
      }
    })
  }

  function ComponentHandleBlur(){
      handleChange("additionalFields",{},field_value_object);
  }
   let field_prop = 
             {
               "field_id":"",
               "field_label":(fieldLabel)?fieldLabel:"",
               "field_value":"",
               "field_mandatory":(mandatoryState)?"yes":"no",
               "field_type":(fieldType)?fieldType:"",
               "field_minlength":"",
               "field_maxlength":"",
               "field_minvalue":"",
               "field_maxvalue":"",
               "field_value_type":"",
               "field_on_blur":"",
               "field_error_msg_required":"",
               "field_error_msg_minlength":"",
               "field_error_msg_maxlength":"",
               "field_error_msg_minvalue":"",
               "field_error_msg_maxvalue":"",
               "field_error_msg_uq":""
           }

  //Validtion props;
   const getValidtionProp=()=>{
        switch (fieldType){
          case "text":
            // field_prop.field_value_type="SpecialCharacter";
            field_prop.field_minlength = 2;
            field_prop.field_maxlength = 50;
            field_prop.field_error_msg_minlength=`Too Short For ${field_prop.field_label}`
            field_prop.field_error_msg_maxlength= `Too Long For ${field_prop.field_label}`
            break;
          case "multilineText":
            field_prop.field_minlength = 2;
            field_prop.field_maxlength = 250;
            field_prop.field_error_msg_minlength=`Too Short For ${field_prop.field_label}`
            field_prop.field_error_msg_maxlength= `Too Long For ${field_prop.field_label}`
            break;
          case "date":
            break;
          case "number":
            field_prop.field_minlength = 2;
            field_prop.field_maxlength = 9;
            field_prop.field_minvalue = 0;
            field_prop.field_maxvalue = 100000000;
            field_prop.field_error_msg_minvalue=`Min value for ${field_prop.field_label} is ${field_prop.field_minvalue}`;
            field_prop.field_error_msg_maxvalue=`Max value for ${field_prop.field_label} is ${field_prop.field_maxvalue}`;
            break;
          case "time":
            break;
          default:
            break;
        }
    }
  
  //validate fieldLabel
  let listOfField = [];
  const setFieldEnter=(str)=>{
      if(field_value_object&&field_value_object.fields){
        field_value_object.fields.map((field,index)=>{
        listOfField.push(field.field_id);
      })


      if(listOfField.indexOf(str)>=0){
        setHelperTextStr('Field Already Exist');
        return false;
      }
      else{
        return true;
      }}
      return true;
  }
   const field_options=[
     {
         "label": "Number",
         "value":"number"
     },
     {
         "label": "Text",
         "value":"text"
     },
     {
         "label": "Multiline Text",
         "value":"multilineText"
     },
     {
       "label":"Date",
       "value":"date"
     },
     {
       "label":"Time",
       "value":"time"
     }
   ]
   
   const classes = useStyles();


    useEffect(()=>{
      if(props.field_value){
         
        setFieldValueObject(StrtoJSON(props.field_value).strObj);
      }
    },[props.field_value])
 
  let fieldArr = new Array();
  if(field_value_object&&typeof(field_value_object.fields)==="array"){
    fieldArr = field_value_object.fields;
  }
     let [index,setIndex] = React.useState();
     
     
    function addFieldButton(event){
      //console.log(field_prop.field_label.length)
      event.preventDefault();
      getValidtionProp();
      if(fieldCount<5&&error){
      if(field_prop.field_label&&field_prop.field_type&&setFieldEnter(String("id__"+(field_prop.field_label.replace(/\s+/g, '_').toLowerCase())))){
        if(fieldLabel.length>=2&&fieldLabel.length<=20){
        if(!field_value_object){
          let temp = [];
          field_prop.field_id =String("id__"+(field_prop.field_label.replace(/\s+/g, '_').toLowerCase()));
          temp.push(field_prop);
          let tempField = {}
          setFieldValueObject(Object.assign(tempField,{"fields":temp}));
          //  handleChange(field.field_id,event,Object.assign(tempField,{"fields":temp}));
          setCreatedComponents(StrtoJSON(props.field_value).strObj);
        }else{
          if(field_value_object.fields){
            let temp = field_value_object.fields;
            field_prop.field_id = String("id__"+(field_prop.field_label.replace(/\s+/g, '_').toLowerCase()));
            temp.push(field_prop);
            let tempField =field_value_object;
            setFieldValueObject(Object.assign(tempField,{"fields":temp}));
              setCreatedComponents(StrtoJSON(props.field_value).strObj);
          }else{
            let temp = [];
            field_prop.field_id = String("id__"+(field_prop.field_label.replace(/\s+/g, '_').toLowerCase()));
            temp.push(field_prop);
            let tempField = {}
              // handleChange(field.field_id,event,Object.assign(tempField,{"fields":temp}));
              setFieldValueObject(Object.assign(tempField,{"fields":temp}));
              setCreatedComponents(StrtoJSON(props.field_value).strObj);
          }
        }
        setHelperTextStr(undefined);
        setFieldLabel('');
        setFieldType('');
        fieldCount =fieldCount+1;
        //  setMandatoryState(false);
      }else if(fieldLabel.length<2){
        setHelperTextStr("Enter Minimum Label lenght 2");
        setError(true);
      }
      else if(fieldLabel.length>20){
        setHelperTextStr("Enter Maximum Label lenght 20");
        setError(true);
      }
        }
      else{
      if(!fieldLabel) {
        setHelperTextStr("Please Enter Label");
        setError(true);
      }else if(!fieldType){
          setHelperTextStr("Please Enter Field type.");
          setError(true);
      }
      // else{
      //     setHelperTextStr("Field is already Created.");
      //     setError(true);
      // }
      }
    }
    else{
      if(error){
      setHelperTextStr("Limits To Create Fields is Reached");
      setError(true);
      }
      else{
        setHelperTextStr("Please Enter Valid Label.");
      }
    }
    }
     
     let targetId = "";
     function getSelectElement(elementString,_index){
      return elementString.field_id=== targetId.nodeValue;
    }
     function removeField(event){
       event.preventDefault();
       targetId = event.target.attributes.reltar;
       let temp = field_value_object.fields;
       {
        if(targetId!=0){
          let selectIndexes = temp.findIndex(getSelectElement,index);
          if(selectIndexes > -1)
           temp.splice(temp.findIndex(getSelectElement), 1);
        }else{
          
         temp = temp.fields.shift();
        }
      }

       setFieldValueObject(temp);
       handleChange("additionalFields",event,field_value_object);
      //  setCreatedComponents(StrtoJSON(props.field_value).strObj);
       fieldCount =fieldCount-1;
      }
    const updateFieldCount =()=>{
      fieldCount=field_value_object.fields.length
    }
   return (
        <div  className={classes.inputroot} onBlur={()=>handleChange(props.field_id,{},field_value_object)}>
            <FormControl>
                    <InputLabel className={classes.label}>{"Maximum 5 custom fields can be added"}</InputLabel>
                    {!(!field_value_object)&&!(!field_value_object.fields)?field_value_object.fields.map((field,i)=>(<div>
                            <div className={[classes.CustomInputGrp]}>
                                    {updateFieldCount()}
                                    <div className={[classes.flexDiv]}>
                                        <RenderField 
                                            ComponentHandleChange={ComponentHandleChange}
                                            ComponentHandleBlur={ComponentHandleBlur}
                                            key={"Custom_"+i}
                                            field_id={field.field_id}
                                            field_parent_class={field.field_parent_class}
                                            field_parent_style={field.field_parent_style}
                                            field_label_class={field.field_label_class}
                                            field_label_style={field.field_label_style}
                                            field_self_class={field.field_self_class}
                                            field_self_style={field.field_self_style}
                                            id={field.fieldid}
                                            field_apipath={field.field_apipath}
                                            field_pastDisable={field.field_pastDisable}
                                            field_disabled={field.field_disabled}
                                            field_label={field.field_label}
                                            field_type={field.field_type}
                                            field_placeholder={field.field_placeholder}
                                            field_value={field.field_value}
                                            field_helperText={field.field_helperText}
                                            field_minlength = {field.field_minlength}
                                            field_maxlength = {field.field_maxlength}
                                            field_maxvalue = {field.field_maxvalue}
                                            field_minvalue ={field.field_minvalue}
                                            field_value_type = {field.field_value_type}
                                            field_error_msg_maxlength={field.field_error_msg_maxlength}
                                            field_error_msg_minvalue={field.field_error_msg_minvalue}
                                            field_error_msg_maxvalue={field.field_error_msg_maxvalue}
                                            field_error_msg_minlength={field.field_error_msg_minlength}
                                            field_error_msg_required={field.field_error_msg_required}
                                            field_error_msg_uq={field.field_error_msg_uq}
                                            field_mandatory={field.field_mandatory}
                                        />
                                    </div>
                                    <Button  id={"Custom_"+i} reltar={field.field_id} ButtonName="-" onClick={removeField}/>
                            </div>
                          </div>))
                    :null}
                    <div className={classes.CustomInputGrp}>
                          <div className={classes.flexDiv}>
                            <InputLabel className={classes.label}>Label Name</InputLabel>
                            <OutlinedInput className={classes.input}
                    
                                  placeholder={'Enter the Label'} 
                                  error
                                  value = {fieldLabel}
                                  inputProps={{minLength:"2", maxLength: "20"}}
                                  onChange={(event)=>{
                                    if(event.target.value.trim()!==""){
                                      setFieldLabel(event.target.value) 
                                    }
                                    else{
                                      setFieldLabel("")
                                    }
                                  }
                                  }
                                  onBlur={()=>{
                                    setFieldLabel(fieldLabel.trim());
                                    let temp_f = field_prop;
                                    temp_f.field_value = fieldLabel;
                                    temp_f.field_type="text";
                                    temp_f.field_label="Label"
                                    temp_f.field_value_type="Name";
                                    temp_f.field_mandatory="yes";
                                    temp_f.field_error_msg_required="Please Enter Label"
                                    temp_f.field_error_msg_uq=""
                                    if(!elementValidation(temp_f)){
                                      setError(false);
                                    }
                                    else{
                                      setError(true);
                                    }
                                    setHelperTextStr(temp_f.field_helperText);
                                  }}
                            />
                             
                              

                          </div>
                          <div className={classes.selectSize}>
                            <InputLabel className={classes.label}>Input Type</InputLabel>
                          <Select  className={classes.input} 
                              value={fieldType}
                              onChange={(event)=>{setFieldType((prev)=>{return (event.target.value)});}}
                          >
                                {field_options.map((name) => (
                                  <MenuItem
                                    key={name.option_label}
                                    value={name.value}
                                    // style={getStyles(name, personName, theme)}
                                    onClick={()=>{setFieldType(name.value)}}
                                  >
                                    {name.option_label}
                                  </MenuItem>
                                ))}
                          </Select>
                          </div>
                          <div className={classes.switchSize}>
                            <InputLabel className={classes.label}>Mandatory Field</InputLabel>
                              <Switchlabel 
                          //  value={mandatoryState}
                            cheked={mandatoryState}
                            // disabled={true}
                            onChange={()=>{setMandatoryState(!(mandatoryState))}}/>
                          </div>
                          <Button  ButtonName=" + " onClick={(event)=>{addFieldButton(event)}}>
                            +
                          </Button>
                    </div>
                    <FormHelperText
                        error={error}
                    >
                          {helperTextStr}
                    </FormHelperText>
            </FormControl>
        </div>  
   );
}
