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
import React, { useContext } from 'react'
import { FormContext } from '../Component/Forms/FormContext';
import { FormControl, FormControlLabel, Checkbox as MuiCheckbox } from '@mui/material';
import { InputLabel } from '@mui/material';
import elementValidate from '../Component/validation';
import FormHelperText from '@mui/material/FormHelperText';
// import  useStyles  from '../Component/Theme_1/FormControlsCss';
import ThemeControls from "../Component/ThemesControl/Config";
export default function Checkbox(props) {
    const { useStyle } = ThemeControls;
    const classes = useStyle();

    const { field_id, field_label, field_type, field_disabled, field_value_type, field_value, field_check_label, field_helperText, field_mandatory } = props;
    const { handleChange } = useContext(FormContext)
    const [checked, setChecked] = React.useState(field_value === "1" ? true : false);

    const field = {
        field_id: field_id,
        field_type: field_type,
        field_disabled: field_disabled,
        field_value: field_value,
        field_helperText: field_helperText,
        field_value_type: field_value_type,
        field_mandatory: field_mandatory,
        field_label: field_label
    }
    function handleBlur() {
        elementValidate(field)
    }

    function handelChecked(value) {
        setChecked(current => !current);
        const _value = value.toString();
        //console.log(value)
        let checkValue = _value === "true" ? "1" : "0";
        handleChange(field_id, {}, checkValue)
    }
    return (
        <div className={classes.inputroot}>
            <div style={{ display: "flex" }}>

                <InputLabel className={classes.label}>{field_label}</InputLabel>
                {field_mandatory === "yes" ? <span
                    style={{
                        fontSize: "18px",
                        color: "#d71729",
                        fontWeight: "400",
                        lineHeight: "20px",
                        transform: "translateY(-2px)"
                    }}>{`*`}</span> : null}


            </div>
            <FormControl className={classes.checkBox} disabled={field_disabled}>
                <FormControlLabel
                    control={<MuiCheckbox
                        id={field_id}
                        // name={name}
                        color="primary"
                        // value={value}
                        checked={checked}
                        onChange={event => handelChecked(event.target.checked)}
                        onBlur={handleBlur}
                    />}
                    label={field_check_label}
                />
            </FormControl>
            <FormHelperText>{field_helperText}</FormHelperText>
        </div>

    )
}
