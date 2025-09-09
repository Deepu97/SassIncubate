import React, { useState,useContext } from 'react';
import { MettingContext } from './MettingContext';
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
  Avatar,
  Badge,
  Link
} from '@mui/material';
import {
  CalendarToday,
  ChevronLeft,
  ChevronRight,
  Add,
  Edit,
  VideoCall,
  Business,

  Schedule,
  Description,
  People,
  Circle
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

const ColorfulStyledCalendar = styled(Calendar)(({ theme }) => ({
  height: '70vh',
  marginTop: theme.spacing(2),
  '& .rbc-today': {
    backgroundColor: theme.palette.primary.light,
    opacity: 0.1,
  },
  '& .rbc-event': {
    borderRadius: '8px',
    padding: '2px 5px',
    boxShadow: theme.shadows[1],
    borderLeft: '4px solid',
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

const getEventStyle = (event) => {
  const colors = {
    team: '#6366f1', // Indigo
    client: '#10b981', // Emerald
    online: '#3b82f6', // Blue
    offline: '#f59e0b', // Amber
    default: '#8b5cf6' // Violet
  };

  return {
    style: {
      backgroundColor: `${colors[event.type] || colors.default}20`,
      borderLeftColor: colors[event.type] || colors.default,
    }
  };
};

const MeetingCalendar = () => {
  const theme = useTheme();
  const {handleValue}= useContext(MettingContext);
  const [tabValue, setTabValue] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 20));
  const [openDialog, setOpenDialog] = useState(false);
  const [form, setForm] = useState({
    title: '',
    agenda: '',
    duration: 15,
    date: '',
    startTime: '',
    mode: 'Online',
    tool: 'inbuilt',
    externalUrl: '',
    meetingType: 'team'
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
  
    const [year, month, day] = form.date.split('-');
    const [hours, minutes] = form.startTime.split(':');

    const startDate = new Date(year, month - 1, day, hours, minutes);
    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + parseInt(form.duration));

    const newEvent = {
      title: form.title,
      agenda: form.agenda,
      start: startDate,
      end: endDate,  // Added end date
      mode: form.mode,
      tool: form.tool,
      externalUrl: form.externalUrl,
      type: form.meetingType
    };
    console.log('New event created:', events);

    setEvents([...events, newEvent]);
    handleValue(newEvent);

    setForm({
      title: '',
      agenda: '',
      duration: 15,
      date: '',
      startTime: '',
      mode: 'Online',
      tool: 'inbuilt',
      externalUrl: '',
      meetingType: 'team'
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
        height: '100%'
      }}
    >
      <Typography variant="caption" sx={{ fontWeight: 600, color: "black" }}>
        {event.title}
      </Typography>
      <Typography variant="caption" sx={{ fontSize: '0.7rem', color: "black" }}>
        {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
      </Typography>
    </Box>
  );

  const upcomingEvents = events.filter(event => {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    return event.start >= today && event.start <= nextWeek;
  });

  return (
    <Box sx={{
      flexGrow: 1,
      p: 3,
      // background: 'linear-gradient(160deg, #f9fafb 0%, #f3f4f6 100%)',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3
      }}>
        <Box>
          <Typography sx={{
            fontSize: "18px",
            fontWeight: '800',
            color: '#1e293b',
            letterSpacing: '-0.5px',
            background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Meeting Calendar
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5 }}>
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            textTransform: 'none',
            fontWeight: '600',
            borderRadius: '12px',
            px: 3,
            py: 1.5,
            boxShadow: 'none',
            background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
            '&:hover': {
              boxShadow: '0 4px 6px rgba(99, 102, 241, 0.3)'
            }
          }}
          onClick={handleDialogOpen}
        >
          New Meeting
        </Button>
      </Box>

      {/* Schedule Meeting Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)'
          }
        }}
      >
        <DialogTitle sx={{
          fontWeight: '700',
          borderBottom: `1px solid rgba(0, 0, 0, 0.08)`,
          py: 2,
          background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white'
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
              InputProps={{
                sx: { borderRadius: '8px' }
              }}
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
              InputProps={{
                sx: { borderRadius: '8px' }
              }}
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
                  sx={{ borderRadius: '8px' }}
                >
                  <MenuItem value={15}>15 minutes</MenuItem>
                  <MenuItem value={30}>30 minutes</MenuItem>
                  <MenuItem value={45}>45 minutes</MenuItem>
                  <MenuItem value={60}>1 hour</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel id="meetingType-label">Meeting Type</InputLabel>
                <Select
                  labelId="meetingType-label"
                  name="meetingType"
                  value={form.meetingType}
                  label="Meeting Type"
                  onChange={handleFormChange}
                  sx={{ borderRadius: '8px' }}
                >
                  <MenuItem value="team">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Circle sx={{ color: '#6366f1', fontSize: '12px' }} /> Team
                    </Box>
                  </MenuItem>
                  <MenuItem value="client">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Circle sx={{ color: '#10b981', fontSize: '12px' }} /> Client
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
                InputProps={{
                  sx: { borderRadius: '8px' }
                }}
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
                InputProps={{
                  sx: { borderRadius: '8px' }
                }}
              />
            </Box>

            <FormControl component="fieldset" sx={{ mt: 1 }}>
              <FormLabel component="legend" sx={{ mb: 1, fontWeight: 500 }}>
                Meeting Mode
              </FormLabel>
              <RadioGroup
                row
                name="mode"
                value={form.mode}
                onChange={handleFormChange}
                sx={{ gap: 2 }}
              >
                <FormControlLabel
                  value="Online"
                  control={<Radio size="small" color="primary" />}
                  label={
                    <Chip
                      icon={<VideoCall sx={{ color: form.mode === 'Online' ? 'white' : '#3b82f6' }} />}
                      label="Online"
                      variant={form.mode === 'Online' ? 'filled' : 'outlined'}
                      color="primary"
                      sx={{
                        px: 1,
                        border: form.mode === 'Online' ? 'none' : undefined,
                        background: form.mode === 'Online' ? 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)' : undefined,
                        color: form.mode === 'Online' ? 'white' : undefined
                      }}
                    />
                  }
                />
                <FormControlLabel
                  value="Offline"
                  control={<Radio size="small" color="warning" />}
                  label={
                    <Chip
                      icon={<Business sx={{ color: form.mode === 'Offline' ? 'white' : '#f59e0b' }} />}
                      label="In-person"
                      variant={form.mode === 'Offline' ? 'filled' : 'outlined'}
                      color="warning"
                      sx={{
                        px: 1,
                        border: form.mode === 'Offline' ? 'none' : undefined,
                        background: form.mode === 'Offline' ? 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)' : undefined,
                        color: form.mode === 'Offline' ? 'white' : undefined
                      }}
                    />
                  }
                />
              </RadioGroup>
            </FormControl>

            {form.mode === 'Online' && (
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
                        label="Built-in"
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
                        label="External"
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
            )}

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
                  startAdornment: <Link sx={{ color: 'action.active', mr: 1 }} />,
                  sx: { borderRadius: '8px' }
                }}
              />
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{
          px: 3,
          py: 2,
          borderTop: `1px solid rgba(0, 0, 0, 0.08)`
        }}>
          <Button
            onClick={handleDialogClose}
            sx={{
              textTransform: 'none',
              fontWeight: '600',
              borderRadius: '8px',
              px: 3,
              color: '#64748b'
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
              borderRadius: '8px',
              px: 3,
              boxShadow: 'none',
              background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
              '&:hover': {
                boxShadow: '0 4px 6px rgba(99, 102, 241, 0.3)'
              }
            }}
          >
            Schedule Meeting
          </Button>
        </DialogActions>
      </Dialog>

      {/* Main Content */}
      <Box sx={{
        display: 'flex',
        flexDirection: { xs: 'column', lg: 'row' },
        gap: 3
      }}>
        {/* Calendar Section */}
        <Box sx={{ flex: 1 }}>
          <Card sx={{
            borderRadius: '16px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
            border: 'none',
            background: 'white'
          }}>
            <CardContent>
              <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2
              }}>
                <Typography variant="h6" sx={{ fontWeight: '700', color: '#1e293b' }}>
                  {format(currentDate, 'MMMM yyyy')}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    onClick={() => navigateDate('prev')}
                    sx={{
                      minWidth: 'auto',
                      p: 1,
                      borderRadius: '8px',
                      borderColor: '#e2e8f0'
                    }}
                  >
                    <ChevronLeft sx={{ color: '#64748b' }} />
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigateDate('today')}
                    sx={{
                      minWidth: 'auto',
                      p: 1,
                      borderRadius: '8px',
                      borderColor: '#e2e8f0',
                      textTransform: 'none',
                      color: '#64748b'
                    }}
                  >
                    Today
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigateDate('next')}
                    sx={{
                      minWidth: 'auto',
                      p: 1,
                      borderRadius: '8px',
                      borderColor: '#e2e8f0'
                    }}
                  >
                    <ChevronRight sx={{ color: '#64748b' }} />
                  </Button>
                </Box>
              </Box>
              <Divider sx={{ mb: 2, borderColor: '#f1f5f9' }} />
              <ColorfulStyledCalendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                defaultDate={currentDate}
                views={['month']}
                components={{
                  event: EventComponent
                }}
                eventPropGetter={getEventStyle}
              />
            </CardContent>
          </Card>
        </Box>

        {/* Sidebar */}
        <Box sx={{ width: { xs: '100%', lg: '380px' } }}>
          {/* Upcoming Meetings */}
          <Card sx={{
            mb: 3,
            borderRadius: '16px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
            border: 'none',
            background: 'white'
          }}>
            <CardContent>
              <Typography variant="h6" sx={{
                fontWeight: '700',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#1e293b'
              }}>
                <Badge
                  badgeContent={upcomingEvents.length}
                  color="primary"
                  sx={{
                    '& .MuiBadge-badge': {
                      background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)'
                    }
                  }}
                >
                  <Schedule sx={{ color: '#6366f1' }} />
                </Badge>
                Upcoming Meetings
              </Typography>

              {upcomingEvents.length > 0 ? (
                <Box sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5
                }}>
                  {upcomingEvents.slice(0, 3).map((event, index) => (
                    <Paper
                      key={index}
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        border: 'none',
                        background: event.type === 'team'
                          ? 'linear-gradient(90deg, #e0e7ff 0%, #c7d2fe 100%)'
                          : 'linear-gradient(90deg, #d1fae5 0%, #a7f3d0 100%)',
                        position: 'relative',
                        overflow: 'hidden',
                        '&:before': {
                          content: '""',
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: '4px',
                          background: event.type === 'team' ? '#6366f1' : '#10b981'
                        }
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {event.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#475569', display: 'block', mb: 0.5 }}>
                        {format(event.start, 'EEE, MMM d')}
                      </Typography>
                      <Typography variant="caption" sx={{
                        color: event.type === 'team' ? '#4f46e5' : '#059669',
                        fontWeight: 500
                      }}>
                        {format(event.start, 'h:mm a')} - {format(event.end, 'h:mm a')}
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
                </Box>
              ) : (
                <Box sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  py: 4,
                  gap: 1,
                  background: '#f8fafc',
                  borderRadius: '12px'
                }}>
                  <Avatar sx={{
                    bgcolor: '#e2e8f0',
                    width: 56,
                    height: 56,
                    mb: 1
                  }}>
                    <CalendarToday sx={{ color: '#94a3b8' }} />
                  </Avatar>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    No meetings scheduled
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                    Your upcoming meetings will appear here
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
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