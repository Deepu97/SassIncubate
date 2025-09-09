import * as React from 'react';
import Button from '@mui/material/Button';
import FormRenderer from '../Component/Forms/FormRenderer.js'
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import ThemeControls from "../Component/ThemesControl/Config.js";
import { Form } from '../Component/Forms/formElement.js';
import { useNavigate } from 'react-router-dom';
import elementValidation from '../Component/validation.js';
// json context
import { FormJSONCreateContext } from '../Component/FormJSONCreateContext.js';


function TabPanels(props) {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  let navigate = useNavigate()
  const { contextJson } = React.useContext(FormJSONCreateContext);

  function handelnavigate(event, link) {
    event.preventDefault();
    navigate(link)
  }

  const objData = Object.keys(contextJson).map((key, index) => {
    if (key !== "xioFEConfig") {
      return (
        <div value='' key={index} className='containers'>
          <FormRenderer formJSON={contextJson[key]} />
        </div>
      );
    }
  });

  return objData;
}

export default function FormComponent(props) {
  const { useStyles, DataTable } = ThemeControls;
  const classes = useStyles();
  const { fieldsData, contextJson , apiString} = React.useContext(FormJSONCreateContext);
  const [open, setOpen] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [msgtype, setMsgType] = React.useState('error');
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({});

  function validateThisForm(jsonContext) {
    let return_error = true;
    jsonContext.fields.forEach(field => {
      if (!elementValidation(field)) {
        return_error = false;
         
        return false;
      }
    });
    return return_error;
  }

  async function getData(path) {
    let formattedString = Object.entries(formData)
      .filter(([key, value]) => value && key) // Only include non-empty values
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join('&');

    let apiUrl = path + '/filter?' + formattedString;
    localStorage.setItem('filterValue', apiUrl);
    apiString(apiUrl);
    setTimeout(() => apiString(), 1000)
  }

  async function handleSubmit(event) {
    event.preventDefault();
    let isFormValid = true;

    if (contextJson) {
      Object.keys(contextJson).forEach((key, _i) => {
        if (key !== "xioFEConfig") {
          let _object = contextJson[key];
            isFormValid = validateThisForm(_object); // Validate the current form section
   
            if (isFormValid) {
              _object.fields.forEach(thisField => {
                setFormData(prev => ({
                  ...prev, 
                  [thisField.field_id]: thisField.field_value // Collect field values
                }));
              });
              getData(fieldsData.config.apiContextSearch)
              setBtnLoading(true);
            } else {
            const msg = 'Please Check Form for errors!';
            setErrorMsg(msg);
            setOpen(true);
          }
        }
      });
    }
  }


  return (
    <>
      <Snackbar className={classes.errorpopup} anchorOrigin={{ vertical: 'top', horizontal: 'center' }} open={open} autoHideDuration={3000} onClose={() => { setOpen(false) }}>
        <Alert onClose={() => { setOpen(false) }} severity={msgtype} sx={{ width: '100%' }}>
          {errorMsg}
        </Alert>
      </Snackbar>
      <Form>
        <TabPanels />
        <div className={classes.fromBtnPanel}>
          <Button className='btnSmt' onClick={handleSubmit}>Search</Button>
        </div>
      </Form>
    </>
  );
}
