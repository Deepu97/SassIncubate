import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
  Alert,
  Icon,
} from '@mui/material';
import { Warning } from '@mui/icons-material';

const JobBoard = () => {
  return (
    <Box className="connections-page" sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Toolbar */}
      <AppBar
        position="sticky"
        sx={{ bgcolor: 'white', color: 'black', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
      >
        <Toolbar sx={{ maxWidth: '1400px', width: '100%', mx: 'auto', py: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold', flexGrow: 1 }}>
            Jobs
          </Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{
              textTransform: 'uppercase',
              fontWeight: 'bold',
              letterSpacing: '2px',
              px: 3,
            }}
          >
            + Post job
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Job Listings */}
          <Grid item xs={12} xl={8}>
            <Card sx={{ borderRadius: 2, overflow: 'hidden' }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  py: 10,
                }}
              >
                <Icon sx={{ fontSize: '120px', color: 'grey.500' }}>
                  <Warning />
                </Icon>
                <Typography
                  variant="h6"
                  sx={{ my: 2, fontWeight: 'bold', textAlign: 'center' }}
                >
                  No jobs posted
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    letterSpacing: '2px',
                    mt: 2,
                    px: 3,
                  }}
                >
                  + Post job
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Upcoming Interviews */}
          <Grid item xs={12} xl={4}>
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 'bold', mb: 2, px: 1 }}
                >
                  Upcoming interviews
                </Typography>
                <Alert severity="info" sx={{ textAlign: 'center', width: '100%' }}>
                  No interviews found
                </Alert>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default JobBoard;