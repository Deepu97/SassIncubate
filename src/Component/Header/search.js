import React, { useEffect, useState } from "react";
import { Dialog,Box, DialogContent, DialogTitle, Button, TextField, List, ListItem, ListItemText, IconButton, InputAdornment } from "@mui/material";
import { SideMenuJson } from '../../modules/menu'
import ThemeControls from "../ThemesControl/Config";
import { Search as SearchIcon, Close as CloseIcon } from "@mui/icons-material";
import { CiSearch} from "react-icons/ci";
import { useNavigate } from 'react-router-dom';


// Flatten Menu Items Function
const flattenMenuItems = (menus) => {
    let flatItems = [];

    const flatten = (items) => {
        items.forEach(item => {
            flatItems.push({
                title: item.title,
                path: item.path,
                icon: item.icon,
            });

            if (item.items) {
                flatten(item.items); // recursively flatten sub-items
            }
        });
    };

    menus.forEach(menu => flatten(menu.item));

    return flatItems;
};


// Main Component
const SearchMenuPopup = () => {
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [results, setResults] = useState([]);
    const { useStyles } = ThemeControls;
    const classes = useStyles();
    const flatMenuItems = flattenMenuItems(SideMenuJson.menus);
    const navigate = useNavigate(); 

    // Open/Close dialog
    const handleClickOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    useEffect(()=>{
        setResults(flatMenuItems);
    },[])

     // Clear search query
 const clearSearch = () => {
    // setSearchQuery("");
    // setResults(flatMenuItems);
    setOpen(false)
  };


    // Search filter
    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        const filteredItems = flatMenuItems.filter(item =>
            item.title.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filteredItems);
    };

  const handleResultClick = (path) => {
    navigate(path);  // Use navigate for navigation
    handleClose();   // Close the dialog after navigation
    setSearchQuery("");
    setResults(flatMenuItems);
  };

    return (
        <div className={classes.srchBox}>

            <div onClick={handleClickOpen} className="srchBtn">
                <CiSearch />
                <div>Search...</div>
            </div>

            {/* Search Dialog */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
              <div className={classes.globalSearch}>
              <Box>
                    {/* Search Input */}
                    <TextField
            autoFocus
            margin="dense"
            placeholder="Search..."
            fullWidth
            variant="outlined"
            value={searchQuery}
            onChange={handleSearch}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                    <img  style={{width:"3rem"}} src="data:image/png;base64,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" alt="img"/>
                  <IconButton onClick={clearSearch}>
                  
                    <CloseIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
                </Box>

                <DialogContent>

                    {/* List of Results */}
                    <List>
                        {results.map((result, index) => (
                            <ListItem button key={index} onClick={() => handleResultClick(result.path)}>
                                <ListItemText
                                    primary={result.title}         // Display the title
                                    secondary={result.path}        // Display the path as a secondary text
                                />
                            </ListItem>
                        ))}
                    </List>
                </DialogContent>
              </div>
            </Dialog>
        </div>
    );
};

export default SearchMenuPopup;
