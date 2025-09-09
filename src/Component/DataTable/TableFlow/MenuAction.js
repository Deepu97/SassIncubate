import React, { useState } from 'react';
import { IconButton, Menu, MenuItem, Typography, Stack, Box } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const options = [
  'Export',
  'Send Mail',
  'Delete'
];

const ITEM_HEIGHT = 48;

export default function LongMenu({ selectedCount = 0 }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <IconButton
        aria-label="more"
        id="long-button"
        aria-controls={open ? 'long-menu' : undefined}
        aria-expanded={open ? 'true' : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      
      <Menu
        id="long-menu"
        MenuListProps={{
          'aria-labelledby': 'long-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: '22ch',
          },
        }}
      >
        {/* <MenuItem disabled>
          <Typography variant="body1" fontWeight="bold">
            Selected: {selectedCount}
          </Typography>
        </MenuItem> */}

        {/* Render menu items */}
        {options.map((option) => (
          <MenuItem key={option} onClick={handleClose}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" width="100%">
              <Typography>{option}</Typography>
              {selectedCount > 0 ? (
                <Box component="span" sx={{ fontSize: 14, color: "gray" }}>
                  {selectedCount}
                </Box>
              ):"All"}
            </Stack>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
