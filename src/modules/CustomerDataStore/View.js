import React, { useState } from "react";
import ThemeControls from "../../Component/ThemesControl/Config.js";
import fieldsData from './viewTableColumn.json';
import contextJson from './masterJson.json';
import uploadJson from './uploadJson.json';
import Upload from './Upload.js';
import Dialog from '@mui/material/Dialog';
import Create from './Create.js'
import Button from '@mui/material/Button';
import Slide from '@mui/material/Slide';
import { FormJSONCreateContext } from '../../Component/FormJSONCreateContext.js';
import DataTable from "../../Component/DataTable/index.js";
import { FiUpload } from "react-icons/fi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="left" ref={ref} {...props} />;
});


function View() {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const [apiPath, setApiPath] = React.useState("");
  const [json, setJson] = React.useState({});
  const [open, setOpen] = useState(false)

  function handleClose() {
    setOpen(false)
  }
  function handleOpen(json) {
    setJson(json)
    setOpen(true)
  }

  const style = {
    '& .MuiDialog-paper': {
      // position: 'absolute',
      // right: 0,
      // top: '50%',
      minWidth: 'calc(40%)',
      // maxHeight: 'calc(100%)',
      // height:'100%',
      // transform: 'translateY(-50%)',
      // margin: 0,
      // borderRadius: 0,
    },
  }

  React.useEffect(() => {
    Object.keys(contextJson).forEach((key, index) => {
      if (key !== "xioFEConfig") {
        contextJson[key].fields.map((field) => {
          if (field.field_default_value) {
            field.field_value = field.field_default_value
            field.id = ""
          } else {
            field.field_value = "";
            field.id = "";
          }
          return field;
        });
      }
    });
  }, [])

  const sampleData = [
    { id: 1, name: 'John', status: 'Active', mobile: 243213, email: 'test@gmail.com', rcs: 'Yes', whatsapp: 'Yes', date: '2024-08-09T12:00:00Z', tags: 'tag' },
    { id: 2, name: 'Doe', status: 'Inactive', mobile: 231312, email: 'test@gmail.com', rcs: 'Yes', whatsapp: 'Yes', date: '2024-08-09T12:00:00Z', tags: 'tag' },
    { id: 3, name: 'Ravi', status: 'Pending', mobile: 231312, email: 'test@gmail.com', rcs: 'Yes', whatsapp: 'Yes', date: '2024-08-09T12:00:00Z', tags: 'tag' },
    { id: 4, name: 'John', status: 'Active', mobile: 243213, email: 'test@gmail.com', rcs: 'Yes', whatsapp: 'Yes', date: '2024-08-09T12:00:00Z', tags: 'tag' },
    { id: 5, name: 'Doe', status: 'Inactive', mobile: 231312, email: 'test@gmail.com', rcs: 'Yes', whatsapp: 'Yes', date: '2024-08-09T12:00:00Z', tags: 'tag' },
    { id: 6, name: 'Ravi', status: 'Pending', mobile: 231312, email: 'test@gmail.com', rcs: 'Yes', whatsapp: 'Yes', date: '2024-08-09T12:00:00Z', tags: 'tag'},
    // Add more sample data as needed
  ];

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth='md'
        // TransitionComponent={Transition}
        sx={style}
      // sx={{ minWidth: '800px'}}
      >
         <Create close={handleClose} contextJson={json}/>
      </Dialog>
      <FormJSONCreateContext.Provider value={{ contextJson, fieldsData }}>
      <div className={classes.flowHeader}>
          <h4>{fieldsData?.config?.contextHeading}</h4>
          <div style={{display:'flex', gap:'20px'}}>
            {/* <Upload/> */}
            <Button variant="contained" onClick={()=>handleOpen(uploadJson)} startIcon={<FiUpload />}>{`Upload ${fieldsData?.config?.contextHeading}`}</Button>
            <Button variant="contained" onClick={()=>handleOpen(contextJson)}>{`Add ${fieldsData?.config?.contextHeading}`}</Button>
          </div>
        </div>
        <DataTable data={sampleData} viewJson={fieldsData} />
      </FormJSONCreateContext.Provider>
    </>
  );
}

export default View;

