import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
// import useStyles from '../Component/Theme_1/ComponentCss';
import ThemeControls from "../Component/ThemesControl/Config.js";
import { Form } from '../Component/Forms/formElement.js';
import Button from '@mui/material/Button';
import FormRenderer from '../Component/Forms/FormRenderer.js'
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
//validation 
import elementValidation from '../Component/validation.js';
//json context
import { FormJSONCreateContext } from '../Component/FormJSONCreateContext.js';
//APISERVICES
import { APIPOST, APIPATCH, APIGET } from '../services/APIServices.js';
//Importing the navigation purposes.. 
import { useNavigate } from 'react-router-dom';
import { MasterContext } from '../services/MasterContext.js';


import Dialog from '@mui/material/Dialog';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other} >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

// function a11yProps(index) {
//   return {
//     id: `simple-tab-${index}`,
//     'aria-controls': `simple-tabpanel-${index}`,
//   };
// };
// function registerDomEvent() {
//   document.addEventListener("click", this.a11yProps(this.attr('tabIndex')));
// }

export default function BasicTabs(props) {
  const { useStyles } = ThemeControls;
  const { renderSuccessPage, apiString, setSubResponse } = React.useContext(FormJSONCreateContext);
  const { contextJson, id, apiContextObj, contextObjective, editData, contextDataArr, contextIndex } = React.useContext(FormJSONCreateContext);
  const { masterData } = React.useContext(MasterContext);

  const classes = useStyles();
  let navigate = useNavigate()
  const [postResponse, setPostResponse] = React.useState();
  const [resWaiting, setResWaiting] = React.useState();
  // const [removeResponse, setremoveResponse] = React.useState();
  const [open, setOpen] = React.useState(false);
  const [openAlert, setOpenAlert] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [msgtype, setMsgType] = React.useState('error');
  const [reset, setReset] = React.useState(false)
  const [generate, setGenerate] = React.useState(false)
  //Tab index
  const [value, setValue] = React.useState(0);
  const [disableBtn, setDesable] = React.useState(false);
  var objData = [];
  const [actionName, setActionName] = React.useState("Search");
  const [contextObj, setContextObj] = React.useState(contextObjective);

  React.useEffect(() => {
    handleContextObjective(contextObj)
  }, [])

  // //console.log(resWaiting)

  const handleContextObjective = (buttonName) => {
    switch (buttonName) {
      case "search":
        setActionName("Search");
        break;
      case "report":
        setActionName("Search");
        break;
      case "create":
        setActionName("Add");
        break;
      case "send":
        setActionName("Send");
        break;
      case "update":
        setActionName("Update");
        break;
      default:
        setActionName("Add");
        break;
    }
  };


  const handleClickOpen = () => {
    setOpenAlert(true);
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
  };


  function getSuccessResponse(res) {
    console.log(res)
    if (res.dataRecevied) {
      if(!apiContextObj.invoiceBulk){
        if (res.dataRecevied.data) {
          apiString('', res.dataRecevied.data)
        } else {
          apiString('', [])
        }
      }
      if (res.dataRecevied.statusCode = "SUCCESS" && contextObj !== "report") {
        setMsgType('success')
        let msg = 'Data has been successfully added';
        hendleErrorMsg(msg)
        setReset(true)
        setSubResponse(true)
      }
    }
  }

  React.useMemo(() => {

    const resetFields = () => {
      Object.keys(contextJson).forEach((key, index) => {
        if (key !== "xioFEConfig") {
          contextJson[key].fields.forEach((field) => {
            if (contextObj === "create" || contextObj === "send" || contextObj === "report") {
              if (field.field_type === "custom") {
                field.field_value = "{}"
              } else if (field.field_type !== "hidden" && field.field_default_value) {
                field.field_value = field.field_default_value
                field.id = ""
              } else {
                field.field_value = ""
                field.id = ""
              }
            } else if (contextObj === "search" || contextObj === "remove") {
              if (field.field_type !== "hidden" && field.field_default_value) {
                field.field_value = field.field_default_value
                field.id = ""
              } else {
                field.field_value = ""
                field.field_SearchValue = ""
                field.id = ""
              }
            } else if (contextObj === "update") {
              field.field_value = editData[field.field_id]
            }

            let _te = document.getElementById(field.field_id);
            if (_te !== null)
              try {
                _te.parentNode.nextSibling.textContent = '';
              } catch (ex) {
                //console.log(_te.parentNode.nextSibling);
                //console.log(ex.message);
              }
          })
        }
      })
    }

    if (reset) {
      resetFields()
      setReset(false)
    }
  }, [reset, contextObj, contextDataArr, contextIndex, contextJson])


  function hendleErrorMsg(msg) {

    if (msg.error === true) {
      if (msg.serverMessages) {
        const keys = Object.keys(msg.serverMessages);
        Object.keys(contextJson).forEach((key, _i) => {
          if (key !== "xioFEConfig") {
            // isFormValid = (validateThisForm(_object));
            contextJson[key].fields.forEach((field) => {
              keys.forEach((fieldKey) => {
                if (field.field_id === fieldKey) {
                  field.field_helperText = msg.serverMessages[fieldKey];
                }
              });
            });
            // //console.log(_i)
            handleTabChange(window.event, 0);
          }
        });
        setOpen(true)
        setErrorMsg(msg.serverMsg)
        setDesable(false)
        setMsgType('error')
      } else {
        setOpen(true)
        setErrorMsg(msg.serverMsg)
        setDesable(false)
        setMsgType('error')
        handleTabChange(window.event, 0);
      }
    } else {
      setOpen(true)
      setErrorMsg(msg)
      setDesable(false)
    }
  }

  // const links = "/Customer360/RemoveConsent/RemoveConsentlList";
  // const link = "/Customer360/CheckConsent/SearchDetailList";
  // const url = "/Customer360/CheckConsent/ConsentLfeCycle";
  // let _data = "";

  // React.useEffect(() => {
  //   function handleClick(link) {
  //     if (link && link !== '' && getResponse) {
  //       if (getResponse.length === 1) {
  //         getResponse.map((arr, index) => {
  //           _data = getResponse[String(index)];
  //           // //console.log("helllo",_data);
  //         });
  //         navigate(url, { state: _data });
  //       } else if (getResponse.length > 1) {
  //         navigate(link, { state: getResponse });
  //       } else {
  //         var msg = "The Consent not found!";
  //         hendleErrorMsg(msg);
  //       }
  //     }
  //   }

  //   if (contextObj === "search") {
  //     handleClick(link);
  //   } else if (contextObj === "remove") {
  //     handleRemove(links);
  //   }
  // }, [getResponse, contextObj, link, links, handleRemove, hendleErrorMsg]);



  // function handleRemove(links) {
  //   if (links && links !== '' && getResponse) {
  //     if (getResponse.length > 0) {
  //       navigate(links, { state: getResponse });
  //     } else {
  //       var msg = "The Consent not found!";
  //       hendleErrorMsg(msg);
  //     }
  //   }
  // }


  const handleTabChange = (event, newValue) => {
    event.preventDefault();
    window.scrollTo(0, 0);
    // console.warn(newValue)
    setValue(newValue);
  };
  const c = (event) => {
    event.preventDefault();
    if (value > 0) {
      setValue(value - 1);
    }
  }
  function TabsTops(props) {
    const { contextJson } = React.useContext(FormJSONCreateContext);
    var __index = 0;
    if (Object.keys(contextJson).length > 1)
      Object.keys(contextJson).forEach((key, index) => {
        if (key !== "xioFEConfig")
          objData[index] = (getTopTabObject(contextJson[key].page_label, __index));
        __index++;
      });
    let retrunData;
    for (let _i = 0; _i < objData.length; ++_i) {

    }
    return Object.keys(objData).map((key) => {
      return objData[key];
    })

  }
  function getTopTabObject(_string, _index) {
    let _id = "simple-tab-" + _index;
    let ariaControls = "simple-tabpanel-" + _index;
    return (<Tab className={classes.hello} label={_string} onChange={() => handleTabChange(window.event, _index)} tabIndex={_index} aria-selected="true" id={_id} aria-controls={ariaControls} />);

  }
  function TabPanels() {
    const { contextJson } = React.useContext(FormJSONCreateContext);
    let objData = new Array();
    //objData.
    var index = 0;
    var Count = Object.keys(contextJson).length - 1;
    Object.keys(contextJson).forEach(key => {
      if (key !== "xioFEConfig") {
        objData[index] = (getTabPanels(contextJson[key], index, (Count - 1)));
        index++;
      }
    });
    return objData;
  }
  function localValidate(event, obj, _index, jsonContext) {
    event.preventDefault();
    window.scrollTo(0, 0);
    //console.log(validateThisForm(jsonContext))
    if (validateThisForm(jsonContext)) {
      handleTabChange(window.event, _index);
      return true;
    } else {
      return false;
    }
    //return 
  }
  function getTabPanels(jsonContext, _index, count) {

    return (
      <TabPanel value={value} index={_index}>
        <FormRenderer formJSON={jsonContext} />
        <div className={classes.ctaNxtPrv}>
          {(_index === 0 ? <Button
            className={classes.btnRset}
            ButtonName="Reset" onClick={() => setReset(true)}
          /> : null
          )}
          {(_index === 0 ? null :
            <Button
              className={classes.btnBck}
              ButtonName="Back"
              onClick={() => handleTabChange(window.event, (_index - 1))}
            />
          )}
          {/* {(count===_index ? <Button ButtonStyle={{"background-color":'#82A9BB',
                 "border-color":'#82A9BB'}}
                    ButtonName="Draft" onClick={(event)=>{event.preventDefault();}}/> :
                   <Button  ButtonStyle={{"background-color":'#82A9BB',
                 "border-color":'#82A9BB'}}
                    ButtonName="Draft" onClick={(event)=>{event.preventDefault();}}/>
                  )} */}
          {(count === _index ? null :
            <Button
              className={classes.btnDflt}
              ButtonName="Next"
              onClick={() => localValidate(window.event, this, (_index + 1), jsonContext)}
            />
          )}
          {(count === _index&&apiContextObj.invoiceBulk ? <Button field_disabled={disableBtn}
            className={classes.btnGen} onClick={generateHandle}
            ButtonName='Generate'
          /> : null
          )}
          {(count === _index ? <Button field_disabled={disableBtn}
            className={classes.btnSmt}
            ButtonName={actionName}
          /> : null
          )}
        </div>
      </TabPanel>);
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

  /////************************//////////

  function generateHandle(event) {
    event.preventDefault();
    let isFormValid = true;
    const generateData={}
    Object.keys(contextJson).forEach((key, _i) => {
      if (key !== "xioFEConfig") {
        let _object = contextJson[key];
        if (isFormValid) {
          isFormValid = (validateThisForm(_object));
          if (isFormValid) {
            _object.fields.forEach(thisField => {
              if (thisField.field_type === "multiSelect") {
                generateData[thisField.field_id] = thisField.field_value;
              } else {
                generateData[thisField.field_id] = thisField.field_value;
              }
            });
            // setDesable(true)
          } else {
            setDesable(false)
          }
        }
      }
    }
    );

    async function postingData(contextJson, data) {
      masterData[`${apiContextObj.apiContextSave}`] = {}
      const path = apiContextObj.apiContextSave
     
      try {
        const response = await APIPOST(path, data, contextJson, getSuccessResponse, hendleErrorMsg, setResWaiting);
        if (response) {
          return response.data
        }
      } catch (error) {
        console.error(error);
        throw error;
      }
    }
    if (isFormValid) {
    postingData(contextJson, generateData);
    }
  }

  //handle submit ------------>

  async function handleSubmit(event) {
    event.preventDefault();
    window.scrollTo(0, 0);
    let isFormValid = true;

    const defaultData = {};
    const formData = {}
    let data = {}
 

    Object.keys(contextJson).forEach((key, _i) => {
      if (key !== "xioFEConfig") {
        let _object = contextJson[key];
        if (isFormValid) {
          isFormValid = (validateThisForm(_object));
          if (isFormValid) {
            _object.fields.forEach(thisField => {
              if (thisField.field_type !== "multiSelect" && thisField.field_type !== "date" && thisField.field_type !== "qRCode" && thisField.field_type !== "formJsonData") {
                formData[thisField.field_id] = thisField.field_value;
              } else if (thisField.field_type === "qRCode") {
                formData[thisField.field_id] = thisField.field_value;
                formData[thisField.field_keyValue] = thisField.url;
              } else if (thisField.field_value === "formJsonData") {
                formData[thisField.field_id] = JSON.stringify(thisField.field_value);
              }
              else {
                formData[thisField.field_id] = thisField.field_value;
                // formData[thisField.field_id] = String(thisField.field_value);
              }
            });
            // setDesable(true)
          }
          else {
            handleTabChange(window.event, _i);
            setDesable(false)
          }
        }
      }
    }
    );
    data = {
      ...formData,
      ...defaultData
    };

      //********post******** */
  async function postingData(contextJson) {
    masterData[`${apiContextObj.apiContextSave}`] = {}
    let path = ''
    if (contextObj === "report") {
      path = apiContextObj.apiContextSave
    } else {
      path = apiContextObj.apiContextSave + '/save'
    }
    try {
      const response = await APIPOST(path, data, contextJson, getSuccessResponse, hendleErrorMsg, setResWaiting);
      if (response) {
        return response.data
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
//********patch******** */
  async function updateData(contextJson) {
    masterData[`${apiContextObj.apiContextSave}`] = {}
    try {
      const response = await APIPATCH(apiContextObj.apiContextSave + '/' + contextDataArr[contextIndex][apiContextObj.id], data, contextJson, getSuccessResponse, hendleErrorMsg);
      if (response) {
        return response.data
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

    async function getData() {
      let formattedString = "";
      console.log(formData)
      for (const key in formData) {
        const value = formData[key];
        if (value && key) {
          formattedString += `${key}=${value}&`;
        }
      }
      // apiString(apiContextObj.apiContextSearch + '/filter?' + formattedString);
      const pathStr = apiContextObj.apiContextSearch.split('/')[0]
      if(pathStr === 'mm'){
        apiString(apiContextObj.apiContextSearch + formattedString);
      }else{
        apiString(apiContextObj.apiContextSearch + '/filter?' + formattedString);
      }

      setTimeout(() => apiString(), 1000)

    }


    if (isFormValid) {
      if (contextObj === "create") {
        postingData(contextJson);
      } else if (contextObj === "report") {
        postingData(contextJson);
      } else if (contextObj === "send") {
        handleClickOpen()
      } else if (contextObj === "update") {
        updateData(contextJson)
      } else if (contextObj === "search" || contextObj === "remove") {
          getData();
      }
    } else {
      // alert("Please check form for errors");
      var msg = 'Please Check Form for errors!';
      hendleErrorMsg(msg)
    }
    return false;
  }



  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  function handelnavigate(event, link) {
    event.preventDefault();
    navigate(link)
  }

  const contextClass = props.contextClass;
  let ShowTopTabs = false;
  if (Object.keys(contextJson).length > 2) {
    ShowTopTabs = true;
  }
  TabsTops();

  // const alertTypeValue = contextJson?.Parameter?.fields.find(field => field.field_id === "AlertType").field_value;
  // //console.log(alertTypeValue)

  return (
    <React.Fragment >
      <Snackbar className={classes.errorpopup} anchorOrigin={{ vertical: 'top', horizontal: 'center' }} open={open} autoHideDuration={2000} onClose={handleClose}>
        <Alert onClose={handleClose} severity={msgtype} sx={{ width: '100%' }}>
          {errorMsg}
        </Alert>
      </Snackbar>
      <Dialog
        // open='true'
        open={openAlert}
        maxWidth='lg'
        onClose={handleCloseAlert}
      >
    
      </Dialog>
      <Form onSubmit={handleSubmit}>
        {ShowTopTabs === true ? <Box className={contextClass}>
          <Box className={classes.formtab} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleTabChange} aria-label="">
              {/* <TabsTops /> */}
              {(Object.keys(contextJson).length > 1) ?
                Object.keys(contextJson).map((key, index) => {
                  if (key !== "xioFEConfig") {
                    // objData[index] =  (getTopTabObject(contextJson[key].page_label,index));
                    return (<Tab label={contextJson[key].page_label} onChange={() => handleTabChange(window.event, index)} tabIndex={index} aria-selected="true" id={"simple-tab-" + index} aria-controls={"simple-tabpanel-" + index} />)
                  }
                }) : null}
              {/* {Object.keys(objData).map((key, idx) => (
            <Tab/>
          ))} */}
            </Tabs>
          </Box>

          <TabPanels />
        </Box>
          : <Box className={contextClass}>
            {Object.keys(contextJson).map((key, index) => {
              if (key !== "xioFEConfig") {
                return (
                  <>
                    {contextJson[key].page_label && <div className={classes.formTabheading}>
                      {contextJson[key].page_label && <h1>{contextJson[key].page_label}</h1>}
                      {contextJson[key].btn_name && (
                        <button className={classes.subBtn} onClick={(event) => handelnavigate(event, contextJson[key].btn_link)}>
                          {contextJson[key].btn_name}
                        </button>
                      )}
                    </div>}
                  </>
                );
              }
              return null;
            })}
            <TabPanels />
          </Box>


        }
      </Form>
    </React.Fragment>
  )
}

