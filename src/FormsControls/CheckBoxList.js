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
 import React,{useState,useEffect} from 'react'
import { FormControl, MenuItem, FormHelperText,InputLabel } from '@mui/material';
// import  useStyles  from '../Component/Theme_1/FormControlsCss';
import ThemeControls from "../Component/ThemesControl/Config";
import Selects from '@mui/material/Select';
import { FormContext } from '../Component/Forms/FormContext';
import elementValidate from '../Component/validation';
import  { useContext } from  'react';
import { APIGET } from '../services/APIServices';

import { MasterContext } from '../services/MasterContext';

function CheckBoxList(props) {
  const {useStyle} = ThemeControls;
    const classes = useStyle();
  
  
  const { field_type, field_id, field_label, field_placeholder,field_disabled, field_value,field_option_src, field_options,field_helperText,field_minlength,field_maxlength,field_maxvalue,field_value_type,field_minvalue,field_error_msg_required,field_error_msg_minlength,field_error_msg_maxlength,field_error_msg_minvalue,field_error_msg_maxvalue,field_error_msg_uq,field_mandatory } = props;
  let {masterData} = React.useContext(MasterContext);
  const [fieldOptions,setFieldOptions] = React.useState(field_options);
  const { handleChange } = useContext(FormContext);
  const [list, setList] = useState([]);
  var str = field_value;
  //console.log(field_value)
  // var arr = str.split(",").map(Number);
  const [checkedItems, setCheckedItems] = useState(field_value?field_value:[]);

    useEffect(()=>{
      var str = checkedItems.join(",");
      handleChange(field_id,{},str);
    },[checkedItems])

  const handleCheckboxChange = (value) => {
    if (checkedItems.includes(value)) {
      setCheckedItems(checkedItems.filter((item) => item !== value));
    } else {
      setCheckedItems([...checkedItems, value]);
    }
  };
 
  async function getOptions(props) {
    try{
      if(props.field_option_src_context){
        // if(false){
          if(props.field_option_check_local_storage==="true"&&(masterData[`${props.field_option_src_context}`]&&masterData[`${props.field_option_src_context}`][`${field_id}`]&&masterData[`${props.field_option_src_context}`][`${field_id}`][`${props.field_option_src_critieria}`])){
            setFieldOptions(masterData[`${props.field_option_src_context}`]&&masterData[`${props.field_option_src_context}`][`${field_id}`]&&masterData[`${props.field_option_src_context}`][`${field_id}`][`${props.field_option_src_critieria}`]);
          }
      else{
          let APIRES =await APIGET(props.field_option_src_context+`/`+props.field_option_src_critieria).then(
          (APIRES)=>{
              //console.log(APIRES);
              let responseArray =new Array();
              let _i =0;
              if(props.field_select_all_label){
                  let _obj = new Object();
                  _obj.option_label = props.field_select_all_label;
                  _obj.value = props.field_select_all_value;
                  responseArray[_i] = _obj;
                  _i++;  
              }
              Object.keys(APIRES.data).forEach( key => {
                  let _obj = new Object();
                  _obj.option_label = APIRES.data[key][props.field_option_label];
                  _obj.value = APIRES.data[key][props.field_option_value];
                  responseArray[_i] = _obj;
                  _i++; 
              })
              //fieldOptions = responseArray; 
              setFieldOptions(responseArray);
              if(masterData[`${props.field_option_src_context}`&&`${props.field_option_src_context}`]){
                if(masterData[`${props.field_option_src_context}`][`${field_id}`]){
                  masterData[`${props.field_option_src_context}`][`${field_id}`][`${props.field_option_src_critieria}`] = responseArray;
                }
                else{
                  masterData[`${props.field_option_src_context}`][`${field_id}`] = {}
                  masterData[`${props.field_option_src_context}`][`${field_id}`][`${props.field_option_src_critieria}`] = responseArray;
                }
              }
              else{
                masterData[`${props.field_option_src_context}`]={}
                masterData[`${props.field_option_src_context}`][`${field_id}`] = {}
                masterData[`${props.field_option_src_context}`][`${field_id}`][`${props.field_option_src_critieria}`] = responseArray;
              }
          }
          );            
        }                  
      }
    } catch(err){/** TODO Do Nothing */}
  }
useEffect(()=>{
getOptions(field_option_src);
},[field_option_src])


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
        <div className={classes.CheckBoxList} >

        {fieldOptions.map((option, i) => <label key={i}>
            <input
            type="checkbox"
            value={option.value}
            checked={checkedItems.includes(option.value)}
            // onChange={(e)=>onHandleChange(e)}
            onChange={() => handleCheckboxChange(option.value)}
            /> {option.option_label}
        </label>)}
        </div>
        {/* <div>Selected Value: {list.length ? list.join(', ') : null}</div> */}
        {/* {//console.log(list)} */}
    </div>
  ); 
}
 
export default CheckBoxList;
