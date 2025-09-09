// ConnectionsDashboard.js
import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Button,
  Tabs,
  Tab,
  TextField,
  Link,
  Divider,
  IconButton
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const connections = [
  {
    id: 1,
    name: "SyncCore",
    founder: "Namit Sharma",
    type: "STARTUP",
    image: "data:image/jpeg;base64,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",
    linkedin: "https://www.linkedin.com/company/synccore/",
  },
  {
    id: 2,

    name: "FreshFruits",
    founder: "RajaRam",
    type: "STARTUP",
    image: "data:image/jpeg;base64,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",
    linkedin: "https://www.linkedin.com/company/freshfruits/",
  }
];

const ConnectionsDashboard = () => {
  return (
    <Box sx={{ p: 3, bgcolor: "linear-gradient(to bottom right, #e3f2fd, #fce4ec)", minHeight: "100vh" }}>
      {/* Title & Tabs */}
      <Typography variant="h4" fontWeight="bold" color="primary" mb={2}>
        🎯 Connections
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <Typography sx={{ mr: 2, fontWeight: 500 }}>
          You have <strong>{connections.length}</strong> active connections
        </Typography>
        <TextField
          size="small"
          placeholder="🔍 Search a connection"
          variant="outlined"
          sx={{
            ml: "auto",
            width: 250,
            bgcolor: "#fff",
            borderRadius: 2,
            boxShadow: "0px 2px 5px rgba(0,0,0,0.1)"
          }}
        />
        <Tabs value={0} sx={{ ml: 2 }}>
          <Tab label="Active" sx={{ color: "primary.main", fontWeight: 600 }} />
          <Tab label="Pending" sx={{ color: "warning.main", fontWeight: 600 }} />
          <Tab label="Rejected" sx={{ color: "error.main", fontWeight: 600 }} />
        </Tabs>
      </Box>

      {/* Main layout */}
      <Grid container spacing={3}>
        {/* Connections List */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={3}>
            {connections.map((conn) => (
              <Grid item xs={12} sm={6} key={conn.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    background: "linear-gradient(to top left, #ffffff, #e3f2fd)",
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)"
                  }}
                >
                  <CardHeader
                    avatar={<Avatar src={conn.image} sx={{ width: 48, height: 48 }} />}
                    title={
                      <Typography fontWeight="bold" variant="subtitle1" color="primary.dark">
                        {conn.name}
                      </Typography>
                    }
                    subheader={
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '200px'
                        }}
                      >
                        {conn.founder}
                      </Typography>
                    }
                    action={
                      <Box
                        sx={{
                          fontSize: "0.7rem",
                          bgcolor: "#f0f0f0",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 2,
                          color: "#1976d2",
                          fontWeight: "bold"
                        }}
                      >
                        {conn.type}
                      </Box>
                    }
                  />
                  <CardContent sx={{ pt: 0, pb: 2, px: 2 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        height: '40px'
                      }}
                    >
                      We are a community of developers prepping for coding interviews, participating in hackathons, and sharing knowledge.
                    </Typography>

                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Link href={conn.linkedin} target="_blank" rel="noopener">
                        <Box
                          component="img"
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKYAAACUCAMAAAAu5KLjAAAAb1BMVEUKZsL///8AYsEAW7/L1+2asN3w9Ppiic4AZMElbcTa4/JBeshHfsoAX8AAWb5Qh80AU7xfj9EAVr34+v3g6PUAT7u8zenp7/hpjtDU3/EAS7qhtt85d8gsccWou+GzxOV3m9WEptlXg8yQq9ttlNFifEQKAAAC20lEQVR4nO2bYXOiMBCGSYIaK0EkCKVCEfT//8ar2jmUrM5dGi65mff5mhGf2WzIsoEoAgAAAAAAAAAAAAD/BVKlQikhuG+Rl6Rq91mWZbdIcuXb5SlcnSrNruh6K6RvHxq1Ktgd3TpIT7FasgfeQoyn2mg2oQ7PU0b11JKxRXDrSB1NS1a0oYWTE8FkrA8snDKiLFmc+xZ7hG9JTb33LfaI6klNFpim+D801ZnW/PAt9ohsSMsq8y32iORLSrNLfYtNUAdKcxVa3ckHIpxxFNouFAkznMshsE3owr6cap5Dy8wr8tFT90FaRlKcx/zUdRPgjN8Q/FQWS62rujtnoS3yO6TgzbBaDa0INpTfSMm5DO4+BIAtXxkt0izL8lTNnNiS4OXwOMaVjJK+K+OyOxybSKoZb2Zrk/vK4/koF8kpvutF6Pg05DOJStm9GYzPv3yIp4PF5qops7asjKKlbLJZ5l7y2CzkFuK35rTB9EVyiZhqO/N3F8r1HDuEpWb6Xpg/u1HsxKs//JeaaW/0x0Z07/5Jykoz/3wueaFXrhPURjPrX1sydnSdnxaam/OLGb+hE8eeFprbp6tnpMjdTruFJtlqnHJy29Oz0PwjisZpOOfSZCen2TmbZu20YppNkw0uq5D5NA8uH/d/oql1UVRP76GVy1auvebbot3v9x/prqNNtct+mbXmcf19Fqfyo1F3Xtk5XOuWmtXm7sBQJKTnwmFBZ6c5aS3m1FEd6xxuRHaa50mg9lQ4S9+a8fSggzz5jH3nptGalwOx2mPubqnbaNbG+wuyJcom35qf5hLmRmfcv2ZvaqbE47BnTf1urg3iPMS35pKofcQiPM0NNKEJTWhCE5rQhCY0oQlNaEITmtCEJjShCU1oBqFJNPcPo+a7eUShE0KT6BbXDjUj2SQG46dscj1sR3Y3iA8xZWtexfVrFAaSHlXf/P1VAAAAAAAAAAAAAAD4Cb8AP1Q8h9pDZX0AAAAASUVORK5CYII="
                          alt="Description"
                          sx={{ height: 30, width: 30 }}
                        />
                      </Link>
                      {/* <Link
                        href={connections.linkedin}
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
                      >hello</Link> */}
                      {/* <Button
                    variant="outlined"
                    size="small"
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                      color: "#1976d2",
                      borderColor: "#1976d2",
                      "&:hover": {
                        bgcolor: "#e3f2fd"
                      }
                    }}
                  >
                    View
                  </Button> */}
                      {/* <Button
                    variant="contained"
                    size="small"
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                      bgcolor: "#d81b60",
                      "&:hover": {
                        bgcolor: "#c2185b"
                      }
                    }}
                  >
                    Join
                  </Button> */}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Right Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 3, bgcolor: "#fff" }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" color="warning.main">
                ⏳ Pending Requests
              </Typography>
              <Box sx={{ textAlign: "center", mt: 3, color: "#bbb" }}>
                <Typography fontSize={48}>😕</Typography>
                <Typography>No pending requests found</Typography>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3, boxShadow: 3, bgcolor: "#fff" }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" color="success.main">
                🟢 Online Connections
              </Typography>
              <Box sx={{ textAlign: "center", mt: 3, color: "#bbb" }}>
                <Typography fontSize={48}>🛑</Typography>
                <Typography>No connections online right now</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>

  );
};

export default ConnectionsDashboard;
