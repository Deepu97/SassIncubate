import React, { useState } from 'react';
import {
  Box,
  Grid,
  Container,
  Typography,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Button,
  TextField,
  Avatar,
  IconButton,
  Divider,
  Tabs,
  Tab,
  Paper,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText
} from '@mui/material';
import {
  Edit as EditIcon,
  Close as CloseIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  Update as UpdateIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  WhatsApp as WhatsAppIcon,
  Work as WorkIcon
} from '@mui/icons-material';

const ProfileEditPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [avatar, setAvatar] = useState('https://cdn.incubate.com/demo.incubate.com/investors/1c277bb4-69ba-47dc-b6dc-1983d1b5bcd1/logo/d21bd97652bd22b579904d3ec9c68cc8.jpg?tr=w-150,h-150,cm-pad_resize');
  const [formData, setFormData] = useState({
    name: '',
    email: '044 3276 454 935',
    designation: '',
    countryCode: '+91',
    mobileNumber: '',
    whatsappNumber: ''
  });
  const [avatarEditMode, setAvatarEditMode] = useState(false);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAvatar(event.target.result);
        setAvatarEditMode(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarCancel = () => {
    setAvatarEditMode(false);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ bgcolor: 'background.paper', py: 4, boxShadow: 1 }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2
          }}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
              Account Settings
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 2,
              textAlign: { xs: 'center', md: 'right' }
            }}>
              <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', md: 'block' } }}>
                After using incubate SaaS platform for a bit now, how would<br />
                you rate your experience?
              </Typography>
              <Button 
                variant="outlined" 
                sx={{ 
                  textTransform: 'uppercase',
                  fontWeight: 'bold',
                  letterSpacing: '0.1rem'
                }}
              >
                Leave feedback
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Navigation Tabs */}
      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Paper elevation={0} sx={{ mb: 3 }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab 
              label="Personal Information" 
              icon={<PersonIcon />} 
              iconPosition="start" 
              sx={{ minHeight: 48 }}
            />
            <Tab 
              label="Availability Hours" 
              icon={<ScheduleIcon />} 
              iconPosition="start" 
              sx={{ minHeight: 48 }}
            />
            <Tab 
              label="Platform Updates" 
              icon={<UpdateIcon />} 
              iconPosition="start" 
              sx={{ minHeight: 48 }}
            />
          </Tabs>
        </Paper>
      </Container>

      {/* Main Content */}
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {/* Left Column - Form */}
          <Box sx={{ flex: 1 }}>
            <Card elevation={0}>
              <CardHeader 
                title={
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Your Personal Information
                  </Typography>
                }
              />
              <Divider />
              <CardContent>
                <form>
                  {/* Avatar Section */}
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <Box sx={{ position: 'relative', mr: 3 }}>
                      <Avatar 
                        src={avatar} 
                        sx={{ 
                          width: 125, 
                          height: 125,
                          border: '2px solid',
                          borderColor: 'divider'
                        }}
                      />
                      {avatarEditMode ? (
                        <>
                          <IconButton
                            sx={{
                              position: 'absolute',
                              bottom: 0,
                              right: 0,
                              bgcolor: 'background.paper',
                              '&:hover': { bgcolor: 'background.default' }
                            }}
                            component="label"
                          >
                            <input 
                              type="file" 
                              hidden 
                              accept=".png,.jpg,.jpeg" 
                              onChange={handleAvatarChange}
                            />
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            sx={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              bgcolor: 'background.paper',
                              '&:hover': { bgcolor: 'background.default' }
                            }}
                            onClick={handleAvatarCancel}
                          >
                            <CloseIcon />
                          </IconButton>
                        </>
                      ) : (
                        <IconButton
                          sx={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            bgcolor: 'background.paper',
                            '&:hover': { bgcolor: 'background.default' }
                          }}
                          onClick={() => setAvatarEditMode(true)}
                        >
                          <EditIcon />
                        </IconButton>
                      )}
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      Allowed file types: png, jpg, jpeg and max size of 512kb.
                    </Typography>
                  </Box>

                  {/* Form Fields */}
                  <Grid container spacing={3}>
                    {/* Full Name */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        variant="outlined"
                        placeholder="First name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </Grid>

                    {/* Email */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Email"
                        variant="outlined"
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <EmailIcon />
                            </InputAdornment>
                          ),
                        }}
                        required
                      />
                    </Grid>

                    {/* Designation */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Designation"
                        variant="outlined"
                        placeholder="Designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleInputChange}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <WorkIcon />
                            </InputAdornment>
                          ),
                        }}
                        required
                      />
                    </Grid>

                    {/* Mobile Number */}
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <FormControl sx={{ minWidth: 120 }}>
                          <InputLabel id="country-code-label">Country</InputLabel>
                          <Select
                            labelId="country-code-label"
                            label="Country"
                            value={formData.countryCode}
                            onChange={(e) => setFormData({...formData, countryCode: e.target.value})}
                          >
                            <MenuItem value="+91">India (+91)</MenuItem>
                            <MenuItem value="+1">USA (+1)</MenuItem>
                            <MenuItem value="+44">UK (+44)</MenuItem>
                          </Select>
                        </FormControl>
                        <TextField
                          fullWidth
                          label="Mobile Number"
                          variant="outlined"
                          placeholder="Phone number"
                          name="mobileNumber"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <PhoneIcon />
                              </InputAdornment>
                            ),
                          }}
                          required
                        />
                      </Box>
                    </Grid>

                    {/* WhatsApp Number */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="WhatsApp Number"
                        variant="outlined"
                        placeholder="986543210"
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleInputChange}
                        helperText="If your WhatsApp number is different than mobile number."
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <WhatsAppIcon />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                  </Grid>

                  <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                    <em>To change your email address/mobile number, please contact our support.</em>
                  </Typography>
                </form>
              </CardContent>
              <Divider />
              <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
                <Button 
                  variant="contained" 
                  color="primary"
                  sx={{ 
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    letterSpacing: '0.1rem',
                    px: 4,
                    py: 1
                  }}
                >
                  Save Changes
                </Button>
              </CardActions>
            </Card>
          </Box>

          {/* Right Column - Empty for now */}
          <Box sx={{ width: { xs: '100%', md: '40%' } }}>
            {/* Additional content can be added here */}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ProfileEditPage;