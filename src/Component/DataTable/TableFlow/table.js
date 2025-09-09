import React, { useState } from 'react';
import {
    Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Checkbox, TextField, TableSortLabel, TablePagination
} from '@mui/material';
import TableColumn from './ColumnSelect';
import Filter from './FilterUI';
import ThemeControls from "../../ThemesControl/Config";

const StatusButton = ({statusConfig, value}) => {
    const { useStyles } = ThemeControls;
    const classes = useStyles();
    const status = statusConfig.find(
        (item) => item.status.toLowerCase() === value.toLowerCase()
      );

      const defaultStyle = {
        color: '#000000de',
        backgroundColor: 'transparent'
      };

      const appliedStyle = status ? status.style : defaultStyle;
        
    return (
        <div className={classes.status} style={appliedStyle}>
            {value}
        </div>
    )
};

const DataTable = ({ data, config }) => {
    const { useStyles } = ThemeControls;
    const classes = useStyles();
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('id');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');
    const [selected, setSelected] = useState([]);
    const [visibleColumns, setVisibleColumns] = useState(config.columns.map(col => col.dataIndex));

    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleSelectAllClick = (event) => {
        if (event.target.checked) {
            const newSelecteds = data.map((row) => row.id);
            setSelected(newSelecteds);
        } else {
            setSelected([]);
        }
    };

    const handleClick = (id) => {
        const selectedIndex = selected.indexOf(id);
        let newSelected = [];

        if (selectedIndex === -1) {
            newSelected = newSelected.concat(selected, id);
        } else if (selectedIndex === 0) {
            newSelected = newSelected.concat(selected.slice(1));
        } else if (selectedIndex === selected.length - 1) {
            newSelected = newSelected.concat(selected.slice(0, -1));
        } else if (selectedIndex > 0) {
            newSelected = newSelected.concat(
                selected.slice(0, selectedIndex),
                selected.slice(selectedIndex + 1),
            );
        }

        setSelected(newSelected);
    };

    const isSelected = (id) => selected.indexOf(id) !== -1;

    const filteredData = data.filter(row =>
        Object.values(row).some(value => value.toString().toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const sortedData = filteredData.sort((a, b) => {
        if (a[orderBy] < b[orderBy]) {
            return order === 'asc' ? -1 : 1;
        }
        if (a[orderBy] > b[orderBy]) {
            return order === 'asc' ? 1 : -1;
        }
        return 0;
    });

    const paginatedData = sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <div className={classes.tableContainer}>
            <div className='filterSection'>
                <div className='filterRow'>
                <Filter />
                <TextField
                    className='serachBox'
                    variant="outlined"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search..."
                />
                </div>
             <div className='filterRow'>
             <TableColumn setVisibleColumns={setVisibleColumns} visibleColumns={visibleColumns} config={config}/>
             <TableColumn setVisibleColumns={setVisibleColumns} visibleColumns={visibleColumns} config={config}/>
             </div>
            </div>
            <TableContainer >
                <Table>
                    <TableHead className={selected.length > 0?'selectedRow':''}>
                        <TableRow>
                            {selected.length > 0 ? (
                                <>
                                 <TableCell padding="checkbox">
                                        <Checkbox
                                            size="small"
                                            indeterminate={selected.length > 0 && selected.length < data.length}
                                            checked={data.length > 0 && selected.length === data.length}
                                            onChange={handleSelectAllClick}
                                            inputProps={{ 'aria-label': 'select all' }}
                                        />
                                    </TableCell>
                                    <TableCell colSpan={config.columns.length + 1}>
                                        {selected.length} selected
                                    </TableCell>
                                </>
                            ) : (
                                <>
                                    <TableCell padding="checkbox">
                                        <Checkbox
                                            size="small"
                                            indeterminate={selected.length > 0 && selected.length < data.length}
                                            checked={data.length > 0 && selected.length === data.length}
                                            onChange={handleSelectAllClick}
                                            inputProps={{ 'aria-label': 'select all' }}
                                        />
                                    </TableCell>
                                    {config.columns
                                        .filter(column => visibleColumns.includes(column.dataIndex))
                                        .map((column) => (
                                            <TableCell
                                                key={column.key}
                                                sortDirection={orderBy === column.dataIndex ? order : false}
                                            >
                                                <TableSortLabel
                                                    active={orderBy === column.dataIndex}
                                                    direction={orderBy === column.dataIndex ? order : 'asc'}
                                                    onClick={() => handleRequestSort(column.dataIndex)}
                                                >
                                                    {column.title}
                                                </TableSortLabel>
                                            </TableCell>
                                        ))}
                                </>
                            )}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const isItemSelected = isSelected(row.id);
                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => handleClick(row.id)}
                                    role="checkbox"
                                    aria-checked={isItemSelected}
                                    selected={isItemSelected}
                                >
                                    <TableCell padding="checkbox">
                                        <Checkbox checked={isItemSelected} size="small"/>
                                    </TableCell>
                                    {config.columns
                                        .filter(column => visibleColumns.includes(column.dataIndex))
                                        .map((column) => (
                                            <TableCell key={column.key}>{column.statuses?<StatusButton statusConfig={column.statuses} value={row[column.dataIndex]}/>:row[column.dataIndex]}</TableCell>
                                        ))}
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={filteredData.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </div>
    );
};

export default DataTable;
