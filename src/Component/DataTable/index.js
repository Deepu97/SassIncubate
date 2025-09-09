import React, { useEffect, useState } from 'react';
import {
    Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Checkbox, TextField, TableSortLabel, TablePagination, IconButton
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import ThemeControls from "../ThemesControl/Config.js"
import { MdOutlineModeEdit } from "react-icons/md";
import { LuDownload } from "react-icons/lu";
import { BsTrash, BsEye } from "react-icons/bs";
import { RiListView } from "react-icons/ri";
import Slide from '@mui/material/Slide';
import EditFrom from "../Forms/EditForm.js"
import { FormJSONCreateContext } from '../FormJSONCreateContext.js';
import Delete from "./Delete.js"
import TableColumn from "./TableFlow/ColumnSelect.js"
import MenuAction from "./TableFlow/MenuAction.js"
import { APIGET } from '../../services/APIServices.js';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="left" ref={ref} {...props} />;
});

const style = {
    '& .MuiDialog-paper': {
        position: 'absolute',
        right: 0,
        top: '50%',
        minWidth: 'calc(40%)',
        maxHeight: 'calc(100%)',
        height: '100%',
        transform: 'translateY(-50%)',
        margin: 0,
        borderRadius: 0,
    },
}

const StatusButton = ({ statusviewJson, value }) => {
    const { useStyles } = ThemeControls;
    const classes = useStyles();
    const status = statusviewJson.find(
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

const ActionButton = ({ icon, onClick }) => {
    // Choose the appropriate icon based on the status
    const getIcon = () => {
        switch (icon) {
            case "edit":
                return <MdOutlineModeEdit />;
            case "delete":
                return <BsTrash />;
            case "view":
                return <RiListView  />;
            case "block":
                return <RiListView  />;
            case "download":
                return <LuDownload />;
            default:
                return null; // Optionally return a default icon or null
        }
    };

    return (
        <IconButton onClick={onClick} size="small">
            {getIcon()}
        </IconButton>
    );
};

const DataTable = ({ data, viewJson, apiPath }) => {
    const { useStyles } = ThemeControls;
    const classes = useStyles();
    const { contextJson, searchJson, contextObjective } = React.useContext(FormJSONCreateContext);
    const apiContextObj = viewJson.config;
    const [dataSource, setDataSource] = useState(data);
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('id');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');
    const [selected, setSelected] = useState([]);
    const [openEdit, setOpenEdit] = useState(false)
    const [openDelete, setOpenDelete] = useState(false)
    const [editRow, setEditRow] = useState({})
    const [visibleColumns, setVisibleColumns] = useState(viewJson.columns.map(col => col.dataIndex));


    useEffect(() => {
        async function gettingData(path) {
            try {
                const data = await APIGET(`${path}/all`);

                if (data && data.data && data.data.length > 0) {
                    setDataSource(data.data);
                    // setFilteredData(data.data);
                } else {
                    // setNoData(true);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                //   setLoading(false);
            }
        }

        gettingData(apiPath);
    }, [apiPath]);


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
            const newSelecteds = dataSource.map((row) => row.id);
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

    const filteredData = dataSource.filter(row =>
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

    const handleActionClick = (action, row) => {
        switch (action.status) {
            case "Edit":
                // Handle Edit action logic
                // handleEdit(row);
                setEditRow(row)
                setOpenEdit(true)
                console.log('edit')
                break;

            case "Delete":
                // Handle Delete action logic
                // handleDelete(row);\
                setOpenDelete(true)
                console.log('delete')
                break;

            case "View":
                // Handle View action logic
                // handleView(row);
                console.log('View')
                break;

            case "Activate":
                // Handle Activate action logic
                // handleActivate(row);
                break;

            case "Inactive":
                // Handle Inactive action logic
                // handleInactive(row);
                break;

            default:
                console.log("Action not supported:", action.status);
        }
    };


    const paginatedData = sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <>
            <Dialog
                open={openEdit}
                onClose={() => { setOpenEdit(false) }}
                maxWidth='md'
                TransitionComponent={Transition}
                sx={style}
            // sx={{ minWidth: '600px'}}
            >
                <EditFrom close={() => { setOpenEdit(false) }} contextJson={contextJson} rowData={editRow} apiContextObj={apiContextObj} />
            </Dialog>
            <Dialog
                open={openDelete}
                onClose={() => { setOpenDelete(false) }}
                maxWidth='md'
            // TransitionComponent={Transition}
            // sx={style}
            // sx={{ minWidth: '600px'}}
            >
                <Delete onClose={() => { setOpenDelete(false) }} />
                {/* <EditFrom close={()=>{setOpenEdit(false)}} contextJson={contextJson} rowData={editRow} apiContextObj={apiContextObj}/> */}
            </Dialog>
            <div className={classes.tableContainer}>
                <div className='filterSection'>
                    <div className='filterRow'>
                        {/* <Filter /> */}
                        <TextField
                            className='serachBox'
                            variant="outlined"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search..."
                        />
                    </div>
                    <div className='filterRow'>
                        <TableColumn setVisibleColumns={setVisibleColumns} visibleColumns={visibleColumns} config={viewJson}/>
                        <MenuAction selectedCount={selected?.length}/>
                    </div>
                </div>
                <TableContainer >
                    <Table>
                        <TableHead className={selected.length > 0 ? 'selectedRow' : ''}>
                            <TableRow>
                                {selected.length > 0 ? (
                                    <>
                                        <TableCell padding="checkbox">
                                            <Checkbox
                                                size="small"
                                                indeterminate={selected.length > 0 && selected.length < dataSource.length}
                                                checked={dataSource.length > 0 && selected.length === dataSource.length}
                                                onChange={handleSelectAllClick}
                                                inputProps={{ 'aria-label': 'select all' }}
                                            />
                                        </TableCell>
                                        <TableCell colSpan={viewJson.columns.length}>
                                            {selected.length} selected
                                        </TableCell>
                                    </>
                                ) : (
                                    <>
                                        <TableCell padding="checkbox">
                                            <Checkbox
                                                size="small"
                                                indeterminate={selected.length > 0 && selected.length < dataSource.length}
                                                checked={dataSource.length > 0 && selected.length === dataSource.length}
                                                onChange={handleSelectAllClick}
                                                inputProps={{ 'aria-label': 'select all' }}
                                            />
                                        </TableCell>
                                        {viewJson.columns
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
                                <TableCell>
                                    {viewJson.actions.some(action => action.auth === true) && "Action"}
                                </TableCell>

                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedData.length === 0 ? (
                                <TableRow className="notFound">
                                    <TableCell colSpan={viewJson.columns.length + 2} align="center">
                                        No results found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                paginatedData.map((row) => {
                                    const isItemSelected = isSelected(row.id);
                                    return (
                                        <TableRow
                                            key={row.id}
                                            hover
                                            role="checkbox"
                                            aria-checked={isItemSelected}
                                            selected={isItemSelected}
                                        >
                                            <TableCell padding="checkbox">
                                                <Checkbox checked={isItemSelected} size="small" onClick={() => handleClick(row.id)} />
                                            </TableCell>
                                            {viewJson.columns
                                                .filter(column => visibleColumns.includes(column.dataIndex))
                                                .map((column) => (
                                                    <TableCell key={column.key}>
                                                        {column.statuses ? <StatusButton statusviewJson={column.statuses} value={row[column.dataIndex]} /> : row[column.dataIndex]}
                                                    </TableCell>
                                                ))}
                                            {/* Action buttons rendering */}
                                            <TableCell>
                                                {viewJson.actions
                                                    .filter(action => action.auth === true)
                                                    .map((action, index) => (
                                                        <ActionButton
                                                            key={index}
                                                            icon={action?.config?.icon}
                                                            onClick={() => handleActionClick(action, row)}
                                                        />
                                                    ))}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}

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
        </>
    );
};

export default DataTable;
