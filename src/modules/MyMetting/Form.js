import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Tabs,
  Tab,
  Alert,
  Paper,
  Divider,
  useTheme,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  Chip,
  Avatar
} from '@mui/material';
import { 
  CalendarToday, 
  ChevronLeft, 
  ChevronRight, 
  Add, 
  Edit,
  VideoCall,
  Business,
  Link,
  Schedule,
  Description,
  People
} from '@mui/icons-material';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import 'react-big-calendar/lib/css/react-big-calendar.css';

// Calendar setup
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

const StyledCalendar = styled(Calendar)(({ theme }) => ({
  height: '70vh',
  marginTop: theme.spacing(2),
  '& .rbc-today': {
    backgroundColor: theme.palette.primary.light,
    opacity: 0.2,
  },
  '& .rbc-event': {
    backgroundColor: theme.palette.primary.main,
    borderRadius: '4px',
    padding: '2px 5px',
    boxShadow: theme.shadows[1],
  },
  '& .rbc-header': {
    padding: theme.spacing(1.5),
    fontWeight: 'bold',
    color: theme.palette.text.secondary,
    borderBottom: 'none',
  },
  '& .rbc-day-bg + .rbc-day-bg': {
    borderLeft: `1px solid ${theme.palette.divider}`,
  },
  '& .rbc-month-view': {
    border: 'none',
  },
  '& .rbc-month-row': {
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
}));

const MeetingCalendar = () => {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 20)); // May 20, 2025
  const [openDialog, setOpenDialog] = useState(false);
  const [form, setForm] = useState({
    title: '',
    agenda: '',
    duration: 15,
    date: '',
    startTime: '',
    mode: 'Online',
    tool: 'inbuilt',
    externalUrl: ''
  });
  const [events, setEvents] = useState([]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (direction === 'next') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else {
      newDate.setMonth(new Date().getMonth());
      newDate.setFullYear(new Date().getFullYear());
    }
    setCurrentDate(newDate);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDialogOpen = () => setOpenDialog(true);
  const handleDialogClose = () => setOpenDialog(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Create a new event from the form data
    const [year, month, day] = form.date.split('-');
    const [hours, minutes] = form.startTime.split(':');
    
    const startDate = new Date(year, month - 1, day, hours, minutes);
    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + parseInt(form.duration));
    
    const newEvent = {
      title: form.title,
      agenda: form.agenda,
      start: startDate,
      end: endDate,
      mode: form.mode,
      tool: form.tool,
      externalUrl: form.externalUrl,
      type: form.mode === 'Online' ? 'online' : 'offline'
    };
    
    // Add the new event to the events array
    setEvents([...events, newEvent]);
    
    // Reset the form and close the dialog
    setForm({
      title: '',
      agenda: '',
      duration: 15,
      date: '',
      startTime: '',
      mode: 'Online',
      tool: 'inbuilt',
      externalUrl: ''
    });
    
    setOpenDialog(false);
  };

  const EventComponent = ({ event }) => (
  <Box
    title={`${event.title}\n${event.agenda}\n${format(event.start, 'h:mm a')} - ${format(event.end, 'h:mm a')}`}
    sx={{
      display: 'flex',
      flexDirection: 'column',
      p: 0.5,
      cursor: 'pointer',
      color: '#fff'
    }}
  >
    <Typography variant="caption" sx={{ fontWeight: 600 }}>
      {event.title}
    </Typography>
    <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>
      {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
    </Typography>
    {event.agenda && (
      <Typography
        variant="caption"
        sx={{
          fontSize: '0.7rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}
      >
        {event.agenda}
      </Typography>
    )}
  </Box>
);


  return (
    <Box sx={{ flexGrow: 1, p: 3, backgroundColor: theme.palette.background.default }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 3 
      }}>
        <Typography variant="h4" sx={{ 
          fontWeight: 'bold', 
          color: theme.palette.text.primary,
          letterSpacing: '-0.5px'
        }}>
          Meeting Schedule
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Add />}
            sx={{ 
              textTransform: 'none', 
              fontWeight: '600',
              borderRadius: '8px',
              px: 3,
              py: 1,
              boxShadow: 'none'
            }}
            onClick={handleDialogOpen}
          >
            New Meeting
          </Button>
         
        </Box>
      </Box>

      {/* Schedule Meeting Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={handleDialogClose} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px'
          }
        }}
      >
        <DialogTitle sx={{ 
          fontWeight: '600',
          borderBottom: `1px solid ${theme.palette.divider}`,
          py: 2
        }}>
          Schedule New Meeting
        </DialogTitle>
        <DialogContent>
          <Box 
            component="form" 
            onSubmit={handleFormSubmit} 
            sx={{ 
              mt: 2, 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 2,
              py: 1
            }}
          >
            <TextField
              label="Meeting Title"
              name="title"
              value={form.title}
              onChange={handleFormChange}
              required
              fullWidth
              size="small"
              sx={{ mb: 1 }}
            />
            
            <TextField
              label="Agenda"
              name="agenda"
              value={form.agenda}
              onChange={handleFormChange}
              required
              fullWidth
              multiline
              minRows={3}
              size="small"
            />
            
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel id="duration-label">Duration</InputLabel>
                <Select
                  labelId="duration-label"
                  name="duration"
                  value={form.duration}
                  label="Duration"
                  onChange={handleFormChange}
                >
                  <MenuItem value={15}>15 minutes</MenuItem>
                  <MenuItem value={30}>30 minutes</MenuItem>
                  <MenuItem value={45}>45 minutes</MenuItem>
                  <MenuItem value={60}>1 hour</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth size="small">
                <InputLabel id="mode-label">Mode</InputLabel>
                <Select
                  labelId="mode-label"
                  name="mode"
                  value={form.mode}
                  label="Mode"
                  onChange={handleFormChange}
                >
                  <MenuItem value="Online">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <VideoCall fontSize="small" /> Online
                    </Box>
                  </MenuItem>
                  <MenuItem value="Offline">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Business fontSize="small" /> In-person
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleFormChange}
                InputLabelProps={{ shrink: true }}
                required
                fullWidth
                size="small"
              />
              <TextField
                label="Start Time"
                name="startTime"
                type="time"
                value={form.startTime}
                onChange={handleFormChange}
                InputLabelProps={{ shrink: true }}
                required
                fullWidth
                size="small"
              />
            </Box>
            
            <FormControl component="fieldset" sx={{ mt: 1 }}>
              <FormLabel component="legend" sx={{ mb: 1, fontWeight: 500 }}>
                Meeting Tool
              </FormLabel>
              <RadioGroup
                row
                name="tool"
                value={form.tool}
                onChange={handleFormChange}
                sx={{ gap: 2 }}
              >
                <FormControlLabel 
                  value="inbuilt" 
                  control={<Radio size="small" />} 
                  label={
                    <Chip 
                      icon={<Schedule />} 
                      label="Built-in Scheduler" 
                      variant={form.tool === 'inbuilt' ? 'filled' : 'outlined'}
                      color={form.tool === 'inbuilt' ? 'primary' : 'default'}
                      sx={{ 
                        px: 1,
                        border: form.tool === 'inbuilt' ? 'none' : undefined
                      }}
                    />
                  } 
                />
                <FormControlLabel 
                  value="external" 
                  control={<Radio size="small" />} 
                  label={
                    <Chip 
                      icon={<Link />} 
                      label="External Link" 
                      variant={form.tool === 'external' ? 'filled' : 'outlined'}
                      color={form.tool === 'external' ? 'primary' : 'default'}
                      sx={{ 
                        px: 1,
                        border: form.tool === 'external' ? 'none' : undefined
                      }}
                    />
                  } 
                />
              </RadioGroup>
            </FormControl>
            
            {form.tool === 'external' && (
              <TextField
                label="Meeting URL"
                name="externalUrl"
                value={form.externalUrl}
                onChange={handleFormChange}
                required
                fullWidth
                size="small"
                InputProps={{
                  startAdornment: <Link sx={{ color: 'action.active', mr: 1 }} />
                }}
              />
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ 
          px: 3, 
          py: 2,
          borderTop: `1px solid ${theme.palette.divider}`
        }}>
          <Button 
            onClick={handleDialogClose}
            sx={{
              textTransform: 'none',
              fontWeight: '600',
              borderRadius: '6px',
              px: 3
            }}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            onClick={handleFormSubmit} 
            variant="contained"
            sx={{
              textTransform: 'none',
              fontWeight: '600',
              borderRadius: '6px',
              px: 3,
              boxShadow: 'none'
            }}
          >
            Schedule Meeting
          </Button>
        </DialogActions>
      </Dialog>

      {/* Navigation Tabs */}
      <Paper 
        elevation={0} 
        sx={{ 
          mb: 3,
          borderRadius: '12px',
          border: `1px solid ${theme.palette.divider}`
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{
            '& .MuiTabs-indicator': {
              height: '3px',
              borderRadius: '3px 3px 0 0',
            },
          }}
        >
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Schedule fontSize="small" />
                <span>Calendar</span>
              </Box>
            }
            sx={{ 
              fontWeight: '600',
              py: 2,
              minHeight: 'auto'
            }} 
          />
          <Tab 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Description fontSize="small" />
                <span>Meeting Notes</span>
              </Box>
            }
            sx={{ 
              fontWeight: '600',
              py: 2,
              minHeight: 'auto'
            }} 
          />
        </Tabs>
      </Paper>

      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', lg: 'row' }, 
        gap: 3 
      }}>
        {/* Calendar Section */}
        <Box sx={{ flex: 1 }}>
          <Card sx={{ 
            borderRadius: '12px',
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`
          }}>
            <CardContent>
             
              <Divider sx={{ mb: 2 }} />
              <StyledCalendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                defaultDate={currentDate}
                views={['month']}
                components={{
                  event: EventComponent
                }}
              />
            </CardContent>
          </Card>
        </Box>

        {/* Sidebar */}
        <Box sx={{ width: { xs: '100%', lg: '380px' } }}>
          {/* Meeting Requests */}
          <Card sx={{ 
            mb: 3,
            borderRadius: '12px',
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`
          }}>
            <CardContent>
              <Tabs 
                value={0} 
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{ mb: 2 }}
              >
                <Tab 
                  label="Meeting Requests" 
                  sx={{ 
                    fontWeight: '600',
                    fontSize: '0.875rem',
                    py: 1.5,
                    minHeight: 'auto'
                  }} 
                />
                <Tab 
                  label="Sent Requests" 
                  sx={{ 
                    fontWeight: '600',
                    fontSize: '0.875rem',
                    py: 1.5,
                    minHeight: 'auto'
                  }} 
                />
              </Tabs>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                py: 4,
                gap: 1
              }}>
                <Avatar sx={{ 
                  bgcolor: theme.palette.action.selected,
                  width: 56, 
                  height: 56,
                  mb: 1
                }}>
                  <People fontSize="large" color="disabled" />
                </Avatar>
                <Typography variant="body2" color="text.secondary">
                  No meeting requests
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Meeting requests will appear here
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Meetings This Week */}
          <Card sx={{ 
            borderRadius: '12px',
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`
          }}>
            <CardContent>
              <Typography variant="h6" sx={{ 
                fontWeight: '600',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <Schedule fontSize="small" />
                Upcoming This Week
              </Typography>
              {events.length > 0 ? (
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: 1
                }}>
                  {events.slice(0, 3).map((event, index) => (
                    <Paper key={index} sx={{ 
                      p: 1.5,
                      borderRadius: '8px',
                      border: `1px solid ${theme.palette.divider}`
                    }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {event.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {format(event.start, 'EEE, MMM d')} • {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              ) : (
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  py: 4,
                  gap: 1
                }}>
                  <Avatar sx={{ 
                    bgcolor: theme.palette.action.selected,
                    width: 56, 
                    height: 56,
                    mb: 1
                  }}>
                    <CalendarToday fontSize="large" color="disabled" />
                  </Avatar>
                  <Typography variant="body2" color="text.secondary">
                    No meetings scheduled
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Your upcoming meetings will appear here
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default MeetingCalendar;
