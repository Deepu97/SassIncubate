import React from "react";
import { Grid, Box, Typography } from "@mui/material";

const Dashboard = ({configs}) => {
  return (
    <Box sx={{ flexGrow: 1 }}>
          <Box sx={{marginBottom:'20px'}}>
              <h3>{configs?.title}</h3>
          </Box>
      {configs.rows.map((row, rowIndex) => (
        <Grid container spacing={2} key={rowIndex}  sx={{marginBottom:'20px'}}>
          {row.columns.map((column, colIndex) => (
            <Grid item xs={12} md={column.size} key={colIndex}>
              <Box sx={{height: '100%' }}>
                <Typography variant="subtitle1" sx={{marginBottom:1}}>{column?.heading}</Typography>
                {column.content}
              </Box>
            </Grid>
          ))}
        </Grid>
      ))}
    </Box>
  );
};

export default Dashboard;
