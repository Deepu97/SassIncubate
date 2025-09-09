import React, { useState, useEffect, useContext } from 'react';
import { FormControl, MenuItem, FormHelperText,InputLabel, Select } from '@mui/material';
import { FormContext } from '../Component/Forms/FormContext';
import { MasterContext } from '../services/MasterContext';
import { APIGET } from '../services/APIServices';
import elementValidate from '../Component/validation';

export default function SelectComponent(props) {
  const { handleChange } = useContext(FormContext);
  const { masterData } = useContext(MasterContext);
  const [fieldOptions, setFieldOptions] = useState(props.field_options || []);
  const [fieldDisable, setFieldDisable] = useState(props.field_disabled);
  const [attr, setAttr] = useState();

  useEffect(() => {
    if (props.field_option_src?.field_option_src_context) {
      fetchOptions(props.field_option_src);
    }
  }, [props.field_option_src]);

  useEffect(() => {
    if (typeof props.id === 'number' && props.field_disabled_Edit === 'yes' && props.field_value) {
      setFieldDisable(true);
    } else {
      setFieldDisable(props.field_disabled);
    }
  }, [props.field_disabled, props.id, props.field_disabled_Edit, props.field_value]);

  async function fetchOptions(optionSrc) {
    try {
      if (optionSrc.field_option_src_context) {
        if (
          optionSrc.field_option_check_local_storage === "true" &&
          masterData[optionSrc.field_option_src_context]?.[props.field_id]?.[optionSrc.field_option_src_critieria]
        ) {
          setFieldOptions(
            masterData[optionSrc.field_option_src_context][props.field_id][optionSrc.field_option_src_critieria]
          );
        } else {
          const APIRES = await APIGET(`${optionSrc.field_option_src_context}/${optionSrc.field_option_src_critieria}`);
          const responseArray = APIRES.data.map((item) => ({
            label: formatLabel(item, optionSrc.field_label),
            value: formatValue(item, optionSrc.field_option_value),
            attributes: mapAttributes(item, optionSrc.field_option_attributes),
          }));
          setFieldOptions(responseArray);
          updateMasterData(optionSrc, responseArray);
        }
      }
    } catch (err) {}
  }

  function formatLabel(item, labelConfig) {
    if (typeof labelConfig === 'string') return item[labelConfig];
    if (Array.isArray(labelConfig)) return labelConfig.map(({ column, string }) => column ? item[column] : string).join('');
    return '';
  }

  function formatValue(item, valueConfig) {
    if (typeof valueConfig === 'string') return item[valueConfig];
    if (Array.isArray(valueConfig)) return valueConfig.map(({ column, string }) => column ? item[column] : string).join('');
    return '';
  }

  function mapAttributes(item, attributes = []) {
    return attributes.reduce((acc, att) => ({ ...acc, [`data_${att}`]: item[att] }), {});
  }

  function updateMasterData(optionSrc, responseArray) {
    if (!masterData[optionSrc.field_option_src_context]) masterData[optionSrc.field_option_src_context] = {};
    if (!masterData[optionSrc.field_option_src_context][props.field_id]) masterData[optionSrc.field_option_src_context][props.field_id] = {};
    masterData[optionSrc.field_option_src_context][props.field_id][optionSrc.field_option_src_critieria] = responseArray;
  }

  function handleBlur() {
    elementValidate({ ...props, field_options: fieldOptions });
  }

  function handleSelectionChange(event) {
    const selectedValue = event.target.value;
    const selectedOption = fieldOptions.find(option => option.value === selectedValue);
    if (selectedOption) setAttr(selectedOption.attributes);
    handleChange(props.field_id, {}, selectedValue);
  }

  return (
    <FormControl fullWidth disabled={fieldDisable} error={!!props.field_helperText}>
       <InputLabel id={props.field_id}>{props.field_mandatory === "yes" ? `${props.field_label} *` : props.field_label}</InputLabel>
    <Select
      labelId={props.field_id}
      label={props.field_mandatory === "yes" ? `${props.field_label} *` : props.field_label}
      id={props.field_id}
      value={props.field_value || ''}
      onChange={handleSelectionChange}
      onBlur={handleBlur}
      {...attr}
    >
      {fieldOptions.map(option => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
    {props.field_helperText && <FormHelperText>{props.field_helperText}</FormHelperText>}
  </FormControl>
  
  );
}
