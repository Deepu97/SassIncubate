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
import React, { useEffect }  from "react";
import { useNavigate } from 'react-router-dom';
// import TableSection from './TableSection';
//import PolicyStatusSort from './sms/view/TablePolicytStatusSorting'

import { FormJSONCreateContext } from "../FormJSONCreateContext";
// import PolicyImg    from "../PolicyImg";
// import useStyles    from '../Theme_1/ComponentCss';
import ThemeControls from "../ThemesControl/Config";
// import SuccessPage  from '../SuccessPage';
import Dialog from '@mui/material/Dialog'; 
// import ScrubSuccessPage  from '../ScrubSuccessPage';
import FormSection  from "../../FormLayouts/Configs/FormSection";
// import ProcurementCoustom from '../../modules/Procurement/CoustomCreate';
// import QualityCheckCoustom from '../../modules/QualityCheck/CoustomCreate';

function FormScopeDefiner(obj) {
    const {useStyles} = ThemeControls;
    const apiContextObj = obj.value.apiContextObj;
    const Close =obj.value.close;
    const contextJson = obj.value.contextJson;
    const fieldsData = obj.value.fieldsData;
    const apiString = obj.apiString;
    const contextObjective = obj.value.contextObjective;

    const classes=useStyles();
  
   
    return (
      <FormJSONCreateContext.Provider value={{Close,contextJson,apiContextObj,contextObjective, apiString, fieldsData}}>   
          <FormSection/>
      </FormJSONCreateContext.Provider>
    );
  }
  
  export default FormScopeDefiner;
  