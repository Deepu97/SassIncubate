import React, { useState } from "react";
import { Avatar, Box, Button, Card, Container, Grid, Tab, Tabs, Typography, IconButton } from "@mui/material";
import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import ImageIcon from '@mui/icons-material/Image';
import ThemeControls from "../Component/ThemesControl/Config";

const UserProfile = () => {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  const [selectedTab, setSelectedTab] = useState(0);
  const [profileImage, setProfileImage] = useState("/default-avatar.png");

  const [userData, setUserData] = React.useState(localStorage.getItem("userData") || "{}");

  React.useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("userData") || "{}");
    setUserData(storedData)
  }, []);

  const handleTabChange = (event, newValue) => setSelectedTab(newValue);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  return (
    <Container maxWidth="md" className={classes.profilePage}>
      {/* Cover Image & Profile Section */}
      <Card sx={{ position: "relative", textAlign: "center", overflow: "hidden" }}>
        {/* <Box
          sx={{
            height: 180,
            backgroundImage: `url('https://wallpapercave.com/wp/jdDm5Sq.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "8px 8px 0 0",
          }}
        /> */}

        <Box
          sx={{
            height: 180,
            backgroundImage: `linear-gradient(0deg, rgb(91 135 117 / 50%), rgb(74 117 183 / 18%)), 
                      url('https://assets.minimals.cc/public/assets/images/mock/cover/cover-4.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "8px 8px 0 0",
          }}
        />

        {/* Profile Image and User Info */}
        <Box sx={{ position: "absolute", left: 40, top: 90, display: "flex", gap: "20px", alignItems: "center" }}>
          <Box sx={{ position: "relative" }}>
            <input type="file" accept="image/*" id="profile-upload" style={{ display: "none" }} onChange={handleImageChange} />
            <label htmlFor="profile-upload">
              <Avatar
                src={profileImage}
                sx={{ width: 120, height: 120, cursor: "pointer", border: "4px solid white" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 5,
                  right: 5,
                  background: "#fff",
                  borderRadius: "50%",
                  p: 0.5,
                  cursor: "pointer",
                }}
              >
                <AddAPhotoIcon fontSize="small" color="primary" />
              </Box>
            </label>
          </Box>

          <Box sx={{ color: "#fff", textAlign: "start", mb: 2 }}>
            <Typography variant="h5" sx={{ mt: 1, color: "#fff" }}>{userData.name}</Typography>
            <Typography variant="body2" sx={{ color: "#fff" }}>{userData.role || "User"}</Typography>
          </Box>
        </Box>

        {/* Tabs */}
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          sx={{ "& .MuiTabs-flexContainer": { justifyContent: "flex-end" } }}
        >
          <Tab label="Profile" />
          <Tab label="Followers" />
          <Tab label="Friends" />
          <Tab label="Gallery" />
        </Tabs>
      </Card>

      {/* Tab Content */}
      <Box sx={{ mt: 3 }} className="tab-page">
        {selectedTab === 0 && (
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} md={5}>
              <Card sx={{ p: 2 }}>
                <Typography variant="h6">About</Typography>
                <Typography variant="body2" color="textSecondary">
                  Love exploring nature and technology. Passionate about AI and product development.
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>📍 Live at <b>Gurgaon</b></Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>📧 {userData?.username}</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={7} className="post-input">
              <Card sx={{ p: 2 }}>
                <textarea placeholder="Share your thoughts..." />
                <Box className="post-btn">
                  <Box>
                    {/* <IconButton aria-label="Photo">
                      <ImageIcon color="primary"/>
                    </IconButton> */}
                  </Box>
                  <Button variant="contained" color="primary" sx={{ mt: 1 }}>Post</Button>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}

        {selectedTab === 1 && <Typography>Followers List...</Typography>}
        {selectedTab === 2 && <Typography>Friends List...</Typography>}
        {selectedTab === 3 && <Typography>Gallery...</Typography>}
      </Box>
    </Container>
  );
};

export default UserProfile;
