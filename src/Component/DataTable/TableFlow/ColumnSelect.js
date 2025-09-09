import React, { useState } from 'react';
import {
    Checkbox,
    Button,
    Menu,
    MenuItem,
    FormControlLabel
} from '@mui/material';
import { HiEye } from "react-icons/hi2";
import ThemeControls from "../../ThemesControl/Config";

const TableColumn = ({ visibleColumns, config, setVisibleColumns }) => {
    const { useStyles } = ThemeControls;
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = useState(null);

    const handleColumnMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleColumnMenuClose = () => {
        setAnchorEl(null);
    };

    const handleColumnVisibilityChange = (columnKey) => {
        setVisibleColumns((prevVisibleColumns) =>
            prevVisibleColumns.includes(columnKey)
                ? prevVisibleColumns.filter(key => key !== columnKey)
                : [...prevVisibleColumns, columnKey]
        );
    };

    const handleSelectAll = () => {
        if (visibleColumns.length === config.columns.length) {
            // If all columns are selected, deselect all
            setVisibleColumns([]);
        } else {
            // Otherwise, select all columns
            setVisibleColumns(config.columns.map(column => column.dataIndex));
        }
    };

    const allColumnsSelected = visibleColumns.length === config.columns.length;

    return (
        <div className={classes.bttnSelect}>
            <button
                variant="outlined"
                onClick={handleColumnMenuOpen}
            >
             <HiEye /> Columns
            </button>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                keepMounted
                onClose={handleColumnMenuClose}
                className={classes.menuList}
            >
                <MenuItem>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={allColumnsSelected}
                                onChange={handleSelectAll}
                            />
                        }
                        label="Select All"
                    />
                </MenuItem>
                {config.columns.map(({ key, dataIndex, title }) => (
                    <MenuItem key={key}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={visibleColumns.includes(dataIndex)}
                                    onChange={() => handleColumnVisibilityChange(dataIndex)}
                                />
                            }
                            label={title}
                        />
                    </MenuItem>
                ))}
            </Menu>
        </div>
    );
};

export default TableColumn;
