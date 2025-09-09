import React, { useState,useContext } from 'react';
import { MettingContext } from '../MyMetting/MettingContext';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
  Container,
  Grid,
  Paper,
  Alert,
  IconButton,
  CircularProgress,
  Link,
 
} from '@mui/material';
import {
  ChevronLeft,
  ChevronRight,
  Today,
   VideoCall,
  ArrowUpward
} from '@mui/icons-material';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {
  'en-US': require('date-fns/locale/en-US')
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const EventsCalendar = () => {
  
  const { formData } = useContext(MettingContext);
  console.log("formData", formData);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const staticEvents = [
    {
      id: 1,
      title: 'Event 1',
      start: new Date(2025, 4, 1),
      end: new Date(2025, 4, 1),
      allDay: true,
      color: '#ed7c31'
    },
    {
      id: 2,
      title: 'Event 2',
      start: new Date(2025, 4, 2),
      end: new Date(2025, 4, 2),
      allDay: true,
      color: '#ed7c31'
    },
    {
      id: 3,
      title: 'Event 3',
      start: new Date(2025, 4, 12),
      end: new Date(2025, 4, 12),
      allDay: true,
      color: '#ed7c31'
    }
  ];
  // Map formData to calendar event format (ensure start/end are Date objects)
  const formDataEvents = Array.isArray(formData)
    ? formData.map((event, idx) => ({
        ...event,
        id: `form-${idx}`,
        start: new Date(event.start),
        end: new Date(event.end),
        color: event.color || '#6366F1',
        allDay: event.allDay ?? false
      }))
    : [];
  const events = [...staticEvents, ...formDataEvents];

  const handleNavigate = (newDate) => {
    setCurrentDate(newDate);
  };

  const eventStyleGetter = (event) => {
    const backgroundColor = event.color || '#3174ad';
    return {
      style: {
        backgroundColor,
        borderRadius: '4px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block'
      }
    };
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Loading Overlay */}
      {loading && (
        <Box sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(40, 40, 40, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}>
          <CircularProgress color="primary" size={60} />
        </Box>
      )}

      {/* Header Section */}
     
        <Container maxWidth="xl" sx={{p:2}}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold',color:"#6366F1" ,fontSize:" 2.125rem"}}>
            Events
          </Typography>
        </Container>
      

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ pb: 4 }}>
        <Grid container spacing={3}>
          {/* Calendar Column */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                {/* Calendar Header */}
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  mb: 2
                }}>
                  <Typography variant="h5" color="primary">
                    {format(currentDate, 'MMMM yyyy')}
                  </Typography>
                  <Box>
                    <Button 
                      variant="outlined" 
                      startIcon={<ChevronLeft />}
                      onClick={() => handleNavigate(new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth() - 1,
                        1
                      ))}
                    >
                      Previous
                    </Button>
                    <Button 
                      variant="outlined" 
                      startIcon={<Today />}
                      onClick={() => handleNavigate(new Date())}
                      sx={{ mx: 1 }}
                    >
                      Today
                    </Button>
                    <Button 
                      variant="outlined" 
                      endIcon={<ChevronRight />}
                      onClick={() => handleNavigate(new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth() + 1,
                        1
                      ))}
                    >
                      Next
                    </Button>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Calendar Component */}
                <Box sx={{ height: '70vh' }}>
                  <Calendar
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    defaultView={Views.MONTH}
                    views={[Views.MONTH]}
                    date={currentDate}
                    onNavigate={handleNavigate}
                    eventPropGetter={eventStyleGetter}
                    components={{
                      event: ({ event }) => (
                        <Box sx={{
                          height: '100%',
                          width: '100%',
                          backgroundColor: event.color,
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          px: 0.5
                        }}>
                          <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, fontSize: '8px', textAlign: 'center', width: '100%' }}>
                            {event.title}
                          </Typography>
                        </Box>
                      )
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar Column */}
          <Grid item xs={12} md={4}>
            {/* Events You're Attending */}
            <Card sx={{ mb: 3, height: '48%', overflow: 'auto' }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Events you are attending
                </Typography>
                <Alert severity="info" sx={{ textAlign: 'center' }}>
                  You are not attending any events
                </Alert>
              </CardContent>
            </Card>

            {/* Events This Week */}
            <Card sx={{ height: '48%', overflow: 'auto' }}>
              <CardContent>
               {
                formData.length > 0 ? (
                  <>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Events this week
                    </Typography>
                    {formData.map((event, index) => (
                      <Paper 
                        key={index} 
                        sx={{ 
                          p: 2, 
                          mb: 1, 
                          backgroundColor: '#f5f5f5', 
                          borderRadius: '4px' 
                        }}
                      >
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {event.title}
                        </Typography>
                        <Typography variant="body2">
                          {format(new Date(event.start), 'MMMM dd, yyyy')} - {format(new Date(event.end), 'MMMM dd, yyyy')}
                        </Typography>
                          <Button style={{ display: 'flex', alignItems:"center",justifyContent:"center",gap: '0.5rem', marginTop: '0.5rem', textDecoration: 'none', color: 'inherit',backgroundColor:"white"}}>
                                                <Link
                                                  href={event.externalUrl}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  underline="hover"
                                                  sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    mt: 1,
                                                    fontSize: '0.75rem',
                                                    color: event.type === 'team' ? '#4f46e5' : '#059669'
                                                  }}
                                                >
                                                  <VideoCall sx={{ fontSize: '1rem', mr: 0.5 }} />
                                                  Join Meeting
                                                </Link>
                               
                                             </Button>
                      </Paper>
                    ))}
                  </>
                ) : (
                  <Alert severity="info" sx={{ textAlign: 'center' }}>
                    No events scheduled for this week
                  </Alert>
                )
               }
               
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Scroll to top button */}
      <IconButton 
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          backgroundColor: 'background.paper',
          boxShadow: 3,
          '&:hover': {
            backgroundColor: 'primary.main',
            color: 'common.white'
          }
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUpward />
      </IconButton>
    </Box>
  );
};

export default EventsCalendar;