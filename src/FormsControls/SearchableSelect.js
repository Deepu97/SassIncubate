import React, { useState, useEffect, useRef, useContext } from "react";
import { Autocomplete, TextField } from "@mui/material";
import { debounce } from "lodash";
import { APIGET } from "../services/APIServices";
import { FormContext } from "../Component/Forms/FormContext";
import { MasterContext } from "../services/MasterContext";
import { SiTruenas } from "react-icons/si";

export default function Select(props) {
  const {
    field_id,
    field_label,
    field_disabled,
    field_options,
    field_value,
    field_option_src
  } = props;

  const { handleChange } = useContext(FormContext);
  const { masterData } = useContext(MasterContext);
  const [fieldOptions, setFieldOptions] = useState(field_options || []);
  const [loading, setLoading] = useState(SiTruenas);
  const [value, setValue] = useState(null);

  const fetchOptions = async () => {
    if (!field_option_src) return;
    try {
      const cachedOptions =
        masterData?.[field_option_src.context]?.[field_option_src.criteria];
      if (cachedOptions) {
        setFieldOptions(cachedOptions);
        return;
      }

      const response = await APIGET(`${field_option_src.context}/${field_option_src.criteria}`);
      if (response.data?.length) {
        const formattedOptions = response.data.map((item) => ({
          label: item[field_option_src.label] || "Unknown",
          value: item[field_option_src.value] || "",
        }));

        setFieldOptions(formattedOptions);
        masterData[field_option_src.context] = {
          ...masterData[field_option_src.context],
          [field_option_src.criteria]: formattedOptions,
        };
      } else {
        setFieldOptions([{ label: "Data Not Found", value: "0" }]);
      }
    } catch (error) {
      console.error("Error fetching options:", error);
    } finally {
      setLoading(false);
    }
  };

  const debouncedFetchOptions = debounce(fetchOptions, 300);

  useEffect(() => {
    if (field_option_src?.field_option_src_context) debouncedFetchOptions();
  }, [field_option_src]);

  useEffect(() => {
    if (field_value) {
      const selectedOption = fieldOptions.find((opt) => opt.value === field_value);
      if (selectedOption) setValue(selectedOption);
    }
  }, [fieldOptions, field_value]);

  const handleSelect = (event, newValue) => {
    setValue(newValue);
    handleChange(field_id, {}, newValue ? newValue.value : "");
  };

  return (
    <Autocomplete
    options={fieldOptions}
    getOptionLabel={(option) => option.label}
    value={value}
    onChange={handleSelect}
    loading={loading}
    disabled={field_disabled}
    isOptionEqualToValue={(option, value) => option.value === value.value}
    renderInput={(params) => (
      <TextField {...params} label={field_label} variant="outlined" fullWidth />
    )}
  />
  );
}
