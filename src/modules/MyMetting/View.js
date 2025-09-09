import React, { useState } from "react";
import ThemeControls from "../../Component/ThemesControl/Config.js";
import fieldsData from './viewTableColumn.json';
import contextJson from './masterJson.json';
import Dialog from '@mui/material/Dialog';
import Create from './Create.js';
import Button from '@mui/material/Button';
import Slide from '@mui/material/Slide';
import MyMetting from '../MyMetting/MyMetting.js'
import { FormJSONCreateContext } from '../../Component/FormJSONCreateContext.js';
import DataTable from "../../Component/DataTable/index.js";
import { Description } from "@mui/icons-material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="center" ref={ref} {...props} />;
});

function View() {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const [apiPath, setApiPath] = React.useState("");
  const [open, setOpen] = useState(false)

  function handleClose() {
    setOpen(false)
  }
  function handleOpen() {
    setOpen(true)
  }

  const style = {
    '& .MuiDialog-paper': {
      position: 'absolute',
      right: 0,
      top: '50%',
      minWidth: 'calc(40%)',
      maxHeight: 'calc(100%)',
      height:'100%',
      transform: 'translateY(-50%)',
      margin: 0,
      borderRadius: 0,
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
    { id: 1, userId: 'Alpha ', Rating:"good " ,comments:"Technical Issue",createdAt:"Nov 19 2024, 12:17 pm"},
    { id: 1, userId: 'Gama', Rating:"poor" ,comments:"Technical Issue",createdAt:"Nov 19 2024, 12:17 pm "},
  ];

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth='md'
        // TransitionComponent={Transition}
        // sx={style}
      sx={{ minWidth: '800px'}}
      >
        <Create close={handleClose} />
      </Dialog>
      <FormJSONCreateContext.Provider value={{ contextJson, fieldsData }}>
      <div className={classes.flowHeader}>
          <h4>{fieldsData?.config?.contextHeading}</h4>
          <Button variant="contained" onClick={handleOpen}>{`Add  ${fieldsData?.config?.contextHeading}`}</Button>
        </div>
        <MyMetting/>
      </FormJSONCreateContext.Provider>
    </>
  );
}

export default View;

