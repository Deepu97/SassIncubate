// import React, { useState } from "react";
// import ThemeControls from "../../../Component/ThemesControl/Config.js";
// import fieldsData from './viewTableColumn.json';
// import contextJson from './masterJson.json';
// import Dialog from '@mui/material/Dialog';
// import Create from './Create.js'
// import Button from '@mui/material/Button';
// import Slide from '@mui/material/Slide';
// import { FormJSONCreateContext } from '../../../Component/FormJSONCreateContext.js';
// import DataTable from "../../../Component/DataTable/index.js";

// const Transition = React.forwardRef(function Transition(props, ref) {
//   return <Slide direction="left" ref={ref} {...props} />;
// });

// function View() {
//   const { useStyles } = ThemeControls;
//   const classes = useStyles();
//   const [apiPath, setApiPath] = React.useState("");
//   const [open, setOpen] = useState(false)

//   function handleClose() {
//     setOpen(false)
//   }
//   function handleOpen() {
//     setOpen(true)
//   }

//   const style = {
//     '& .MuiDialog-paper': {
//       position: 'absolute',
//       right: 0,
//       top: '50%',
//       minWidth: 'calc(40%)',
//       maxHeight: 'calc(100%)',
//       height:'100%',
//       transform: 'translateY(-50%)',
//       margin: 0,
//       borderRadius: 0,
//     },
//   }

//   React.useEffect(() => {
//     Object.keys(contextJson).forEach((key, index) => {
//       if (key !== "xioFEConfig") {
//         contextJson[key].fields.map((field) => {
//           if (field.field_default_value) {
//             field.field_value = field.field_default_value
//             field.id = ""
//           } else {
//             field.field_value = "";
//             field.id = "";
//           }
//           return field;
//         });
//       }
//     });
//   }, [])

  // const sampleData = [
  //   { id: 1, templateName: 'vz', status: 'Approved', senderID: 243213, templateContent: 'Hi {{1}}, your Coupon Cod ..', tag: 'Promotional', vid: '122', date: '2024-08-09T12:00:00Z' },
  //   { id: 2, templateName: 'Doe', status: 'New', senderID: 231312, templateContent: 'Hi {{1}}, your Coupon Cod ..', tag: 'Promotional', vid: '122', date: '2024-08-09T12:00:00Z' },
  //   { id: 3, templateName: 'Ravi', status: 'Rejected', senderID: 231312, templateContent: 'Hi Ravi, Your Coupon Cod ..', tag: 'otp', vid: '122', date: '2024-08-09T12:00:00Z' },
  //   { id: 4, templateName: 'John', status: 'Approved', senderID: 243213, templateContent: 'Hi {{1}}, your Coupon Cod ..', tag: 'Promotional', vid: '122', date: '2024-08-09T12:00:00Z' },
  //   { id: 5, templateName: 'Doe', status: 'New', senderID: 231312, templateContent: 'Hi {{1}}, your Coupon Cod ..', tag: 'Promotional', vid: '122', date: '2024-08-09T12:00:00Z' },
  //   { id: 6, templateName: 'Ravi', status: 'Rejected', senderID: 231312, templateContent: 'Hi Ravi, Your Coupon Cod ..', tag: 'otp', vid: '122', date: '2024-08-09T12:00:00Z' },
  //   // Add more sample data as needed
  // ];

//   return (
//     <>
//       <Dialog
//         open={open}
//         onClose={handleClose}
//         maxWidth='md'
//         TransitionComponent={Transition}
//         sx={style}
//       // sx={{ minWidth: '600px'}}
//       >
//         <Create close={handleClose} />
//       </Dialog>
//       <FormJSONCreateContext.Provider value={{ contextJson, fieldsData }}>
//       <div className={classes.flowHeader}>
//           <h4>{fieldsData?.config?.contextHeading}</h4>
//           <Button variant="contained" onClick={handleOpen}>{`Add  ${fieldsData?.config?.contextHeading}`}</Button>
//         </div>
//         <DataTable data={sampleData} viewJson={fieldsData} />
//       </FormJSONCreateContext.Provider>
//     </>
//   );
// }

// export default View;

import React, { useState } from "react";
import ThemeControls from "../../../Component/ThemesControl/Config.js";
import fieldsData from './viewTableColumn.json';
import contextJson from './searchJson.json';
import { FormJSONCreateContext } from '../../../Component/FormJSONCreateContext.js';
import DataTable from "../../../Component/DataTable/index.js";
import FormScopeDefiner from "../../../Component/Forms/FormScopeDefiner";

function View() {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const [apiPath, setApiPath] = React.useState("");
  const [open, setOpen] = useState(false)
  const contextObjective = "search";
  const apiContextObj = fieldsData.config;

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

  const apiString = (query) => {
    console.log(query)
    setApiPath(query);
  };

  return (
    <>
      <FormJSONCreateContext.Provider value={{ contextJson, fieldsData }}>
      <div className={classes.flowHeader}>
      <h4>{fieldsData?.config?.contextHeading}</h4>
          {/* <Button variant="contained" onClick={handleOpen}>{`Create New  ${fieldsData?.config?.contextHeading}`}</Button> */}
        </div>
        <FormScopeDefiner value={{ contextJson, apiContextObj, contextObjective, fieldsData }} apiString={apiString}/>
        <DataTable data={sampleData} viewJson={fieldsData} apiPath={apiPath}/>
      </FormJSONCreateContext.Provider>
    </>
  );
}

export default View;


