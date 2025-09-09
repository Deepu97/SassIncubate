import React, { useState, useEffect, useRef, useContext } from 'react';
import {
  Autocomplete,
  TextField,
  FormControl,
  Checkbox,
  MenuItem,
  ListItemText,
  InputAdornment,
  OutlinedInput
} from '@mui/material';
import { debounce } from 'lodash';
import { APIGET } from '../services/APIServices';
import { MasterContext } from '../services/MasterContext';
import { FormContext } from '../Component/Forms/FormContext';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

export default function MultiSelectCheckBox(props) {
  const {
    field_id,
    field_label,
    field_options,
    field_option_src,
    field_value,
    field_disabled,
  } = props;

  const { masterData } = useContext(MasterContext);
  const { handleChange } = useContext(FormContext);
  const ref = useRef();
  
  const [options, setOptions] = useState(field_options || []);
  const [selectedValues, setSelectedValues] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (field_value) {
      const selectedArray = field_value.split(', ');
      setSelectedValues(selectedArray);
    }
  }, [field_value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchOptions = debounce(async () => {
    if (!field_option_src) return;
    try {
      if (masterData[field_option_src]) {
        setOptions(masterData[field_option_src]);
      } else {
        const response = await APIGET(`${field_option_src}`);
        if (response?.data) {
          setOptions(response.data);
          masterData[field_option_src] = response.data;
        }
      }
    } catch (error) {
      console.error('Error fetching options:', error);
    }
  }, 300);

  useEffect(() => {
    fetchOptions();
  }, [field_option_src]);

  const handleSelectionChange = (event, newValue) => {
    setSelectedValues(newValue);
    handleChange(field_id, {}, newValue.join(', '));
  };

  return (
    <FormControl fullWidth>
      <Autocomplete
        multiple
        disableCloseOnSelect
        // open={menuOpen}
        options={options.map((option) => option.value)}
        getOptionLabel={(option) => options.find((o) => o.value === option)?.label || ''}
        value={selectedValues}
        onChange={handleSelectionChange}
        renderOption={(props, option, { selected }) => (
          <MenuItem key={option} {...props}>
            <Checkbox checked={selected} />
            <ListItemText primary={options.find((o) => o.value === option)?.label || ''} />
          </MenuItem>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            label={field_label}
            placeholder="Select..."
          />
        )}
      />
    </FormControl>
  );
}
