import React from "react";
import { Box, Card, CardContent, Typography, Divider } from "@mui/material";
import Videoupload from "./Videoupload";
import ShortVideo from "./shortVideo";

export default function Clip() {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        p: 3,
        bgcolor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      {/* Left Section - Upload */}
      <Card
        sx={{
          flex: 1,
          borderRadius: 3,
          boxShadow: 4,
          p: 4,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CardContent sx={{ width: "100%", textAlign: "center" }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Upload Video
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Videoupload />
        </CardContent>
      </Card>

      {/* Right Section - Clips */}
      <Card
        sx={{
          flex: 2,
          borderRadius: 3,
          boxShadow: 4,
          p: 2,
        }}
      >
        <CardContent>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Manage Clips
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <ShortVideo />
        </CardContent>
      </Card>
    </Box>
  );
}
