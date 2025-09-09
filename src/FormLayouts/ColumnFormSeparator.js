import React from "react";
import elementValidation from '../Component/validation.js';
import { FormJSONCreateContext } from '../Component/FormJSONCreateContext.js';
import FormRenderer from '../Component/Forms/FormRenderer.js';
import ThemeControls from "../Component/ThemesControl/Config.js";
import { Form } from '../Component/Forms/formElement.js';
import { MasterContext } from '../services/MasterContext.js';
import { APIPOST, APIPATCH, APIGET } from '../services/APIServices.js';
import Button from '@mui/material/Button';
import { BiSolidPlusCircle, BiSolidMinusCircle } from "react-icons/bi";
import Dialog from '@mui/material/Dialog';
import { IoClose } from "react-icons/io5";
import IconButton from '@mui/material/IconButton';
// import Table from './SubTable.js';
import { useNavigate } from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useLocation, useParams } from 'react-router-dom';

function TabFormPart(props) {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const [postResponse, setPostResponse] = React.useState();
  const [openAlert, setOpenAlert] = React.useState(false);
  const { contextJson, renderSuccessPage } = React.useContext(FormJSONCreateContext);
  const {apiContextObj, contextObjective, editData, Close, contextDataArr, contextIndex } = React.useContext(FormJSONCreateContext);
  // const { masterData } = React.useContext(MasterContext);
  const [disableBtn, setDesable] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [openDeal, setOpenDeal] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [msgtype, setMsgType] = React.useState('error');
  const { id } = useParams();
  let navigate = useNavigate()
  const handleClickOpen = () => {
    setOpenAlert(true);
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
  };
  function handelnavigate(event, link) {
    event.preventDefault();
    navigate(link)
  }
// console.log(apiContextObj)

  function TabPanels() {
    const [openTab, setOpenTab] = React.useState(0);
    const [masterJson, setMasterJson] = React.useState(contextJson);

    function cardOpen(index) {
      setOpenTab(prevTab => (prevTab === index ? -1 : index));
    }

    const objData = Object.keys(contextJson).map((key, index) => {
     
      if (key !== "xioFEConfig") {
        return (
          <div className="formColumn">
            {contextJson[key].page_label&&<div className="formTitlePanel">
              <div className="formTitle">
                <span></span>
                <p>{contextJson[key].page_label}</p>
              </div>
              <div>
              </div>
            </div>}
            <div className="formGrid">
              <FormRenderer formJSON={contextJson[key]} />
            </div>
          </div>
        );
      }
      return null;
    });

    return objData;
  }
  function hendleErrorMsg(msg) {
   if(msg){
      setOpen(true)
      setErrorMsg(msg)
      setDesable(false)
    }
  }
  function validateThisForm(jsonContext) {
    let return_error = true;
    jsonContext.fields.forEach(field => {
      if (!elementValidation(field)) {
        return_error = false;
        //console.log(field);
        return false;
      }
    });
    return return_error;
  }
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  async function handleSubmit(event) {

    event.preventDefault();
    window.scrollTo(0, 0);
    //console.log("Submit Cliked")
    let isFormValid = true;
    window.scrollTo(0, 0);
    let apiSign='/save'
    const fdata = {};
    let Arry = [];
    let data;

    Object.keys(contextJson).forEach((key) => {
      if (key !== "xioFEConfig") {
        const form = contextJson[key];
        isFormValid = validateThisForm(form)
        if (isFormValid && validateThisForm(form)) {
          form.fields.forEach((thisField) => {
            const { field_type, field_id, field_value, field_keyValue, url, field_data_type } = thisField;

            if (field_type === "qRCode") {
              fdata[field_id] = field_value;
              fdata[field_keyValue] = url;
            } else if (field_type === "dragDropSelect") {
              Arry = field_value?field_value:[];
              // Arry = field_value.split(', ').map(Number);
            } else if (field_type === "nestedRender") {
              Object.keys(thisField.field_context).forEach((key, index) => {
                const data={}
                const convertInnerArrayToObject = (innerArray) => {
                  const resultObject = {};
                  innerArray.forEach(field => {
                    const { field_id, field_value } = field;
                    const fieldId = field_id.split(".")[0];
                    resultObject[fieldId] = field_value;
                  });
                  return resultObject;
                };  
                if (thisField.field_context[key].TabStyle==="TabFormRow") {
                  if(field_data_type==='Array'){
                    Arry=field_value?.map(item => convertInnerArrayToObject(item));
                  }else{
                    // Use map to convert each inner array to an object
                    const arrayOfObjects = field_value.map(innerArray => convertInnerArrayToObject(innerArray));
                    data['data']=arrayOfObjects
                      fdata[field_id] = data;
                  }
                }else{
                  if (key !== "xioFEConfig"&&thisField.field_context[key].field_type !== ""&&field_data_type!=='Obj'&&field_data_type!=='Array') {
                    const data={}
                    const obj = thisField.field_context[key].fields.reduce((accumulator, field) => {
                      accumulator[field.field_id] = field.field_value;
                      return accumulator;
                    }, {});
                    data['data']=[{...obj}]
                    fdata[field_id] = data;
                  }else if(key !== "xioFEConfig"&&thisField.field_context[key].field_type !== ""&&field_data_type==='Obj'){
                    const obj = thisField.field_context[key].fields.reduce((accumulator, field) => {
                      accumulator[field.field_id] = field.field_value;
                      return accumulator;
                    }, {});
                    fdata[field_id]=obj;
                  }
                }
              });
            } else if (field_type === "nestedAddRowRender") {
              console.log(field_value)
              fdata[field_id] = field_value;
            } else if (field_type === "routingInfo") {
              fdata[field_id] = field_value;
            } else if (field_type === "date") {
              const data_regex_format2 = /^(0?[1-9]|[12][0-9]|3[01])[\/\-](0?[1-9]|1[012])[\/\-]\d{4}$/;
              if (field_value) {
                fdata[field_id] = data_regex_format2.test(field_value) ? field_value : field_value.split('-').reverse().join('-');
              }
            } else if (field_value === "formJsonData") {
              fdata[field_id] = JSON.stringify(field_value);
            } else if (field_type !== "multiSelect"&&field_type !== ""&&field_type !== "undefined") {
              fdata[field_id] = field_value;
            }
          });
        }
      }
    });

    if (apiContextObj.apiContextSave === "gtsAminformation") {
      const dataArray = Arry
      .filter(item => !item.disabled)
      .map(item => item.value);
   
      const result = dataArray.map((carrierId) => ({ ...fdata, carrierid: carrierId }));

      data = [...result];
        apiSign='/saveAll'
    } else {
      data = { ...fdata };
    }

    // //console.log(getResponse);
    async function postingData(contextJson) {
      // masterData[`${apiContextObj.apiContextSave}`] = {}
      try {
        const response = await APIPOST(apiContextObj.apiContextSave + apiSign, data, contextJson, renderSuccessPage, hendleErrorMsg);
        // setPostResponse(response.data);
        if (response) {
          // setPostResponse(response.data);
          return response.data
        }
      } catch (error) {
        console.error(error);
        throw error;
      }
    }

    async function updateData(contextJson) {
      try {
        if (data) {
          if (Array.isArray(data)) {
            const promises = data.map(async (dataItem, i) => {
              const response = await APIPATCH(apiContextObj.apiContextSave + '/' + contextDataArr[contextIndex][apiContextObj.id], dataItem, contextJson, renderSuccessPage, hendleErrorMsg);
              if (response) {
                return response.data;
              }
            });
            const responses = await Promise.all(promises);
            setPostResponse(responses);
            return responses;
          } else if (typeof data === 'object') {
            const response = await APIPATCH(apiContextObj.apiContextSave + '/' + contextDataArr[contextIndex][apiContextObj.id], data, contextJson, renderSuccessPage, hendleErrorMsg);
            if (response) {
              setPostResponse(response.data);
              return response.data;
            }
          }
        }
      } catch (error) {
        console.error(error);
        throw error;
      }
    }
    


    if (isFormValid) {
      if (contextObjective === "create") {
        postingData(contextJson);
      } else if (contextObjective === "update") {
        updateData(contextJson)
        // postingData(contextJson);
      }
    } else {
      var msg = 'Please Check Form for errors!';
      hendleErrorMsg(msg)
      // alert(msg)
    }
    return false;
  }
  let fieldsData={}
  Object.keys(contextJson).forEach((key, index) => {
    if (key !== "xioFEConfig") {
       fieldsData = contextJson[key].fields.map((field,index) => ({
        key: `${index+1}`,
        title: field.field_label,
        dataIndex: field.field_id,
      }));
    }
  });

  return (
    <>
        <Snackbar className={classes.errorpopup} anchorOrigin={{ vertical: 'top', horizontal: 'center' }} open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert onClose={handleClose} severity={msgtype} sx={{ width: '100%' }}>
          {errorMsg}
        </Alert>
      </Snackbar>
      <Dialog
        // open='true'
        open={openAlert}
        // maxWidth='lg'
        onClose={handleCloseAlert}
      >
       {/* <Table fieldsData={fieldsData} contextJson={contextJson} apiContextObj={apiContextObj} id="" /> */}
      </Dialog>
      <Dialog
        // open='true'
        open={openDeal}
        maxWidth='sm'
        className={classes.poup}
        onClose={handleCloseAlert}
      >
      
      </Dialog>
      <div className={classes.ColumnFormSeparator}>
      <div className="fromHeadingPanel">
        <h2>{contextObjective==="update"? `Edit ${apiContextObj?.contextHeading}`:`${apiContextObj?.contextHeading}`}</h2>
          <IconButton aria-label="delete" size="small" onClick={Close}>
            <IoClose fontSize="inherit" />
          </IconButton>
      </div>
      <hr/>
      <div className="formBodyPanel">
      <TabPanels />
      </div>
      {/* <hr/> */}
      <div className='fromBtnPanel'>
        <button className="btnSmt" type="submit" onClick={handleSubmit}>Save</button>
        {/* <Button className="" type="submit" >Send for Approval</Button>
        <Button className="" type="submit" >Pulish to DLT</Button> */}
      </div>
      </div>
      
    </>
  );
}

export default TabFormPart;
