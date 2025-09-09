import React, { useState,useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export default function Videoupload() {
  const [file, setFile] = useState("");//set file adresses
  const [videoUrl, setUrl] = useState("");///set createobjecturl in this to show the video on the page
  const[meta,setMeta]=useState("");//set the duration

  function handleInput(e) {
   
    const fileData = e.target.files[0];
    console.log(fileData);
    if (fileData) {
      const url = URL.createObjectURL(fileData);
      console.log(url);
      setFile(url);
     
    }
  }

  function uploadVideo() {
    if (file) {
     
      setUrl(file);
      console.log("Video uploaded!");
      setFile("");
     
    }

  }
 
  function videoMetadata(e){
    const videometa=e.target;
    const minsec=formatTime(videometa.duration);//convert video duration into 00:00 format
    console.log(minsec);
    setMeta(minsec) ;

  }
  function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f4f6f8"
    >
      <Card sx={{ width: 450, p: 3, borderRadius: 3, boxShadow: 5 }}>
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Upload Your Video
          </Typography>

          {/* File Upload Box */}
          <Box
            sx={{
              border: "2px dashed #aaa",
              borderRadius: 2,
              height: 150,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#fafafa",
              cursor: "pointer",
              mb: 2,
              "&:hover": { bgcolor: "#f0f0f0" },
              position: "relative",
            }}
          >
            <input
              name="file"
              type="file"
              accept="video/*"
              onChange={handleInput}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                opacity: 0,
                cursor: "pointer",
              }}
            />
            <Typography color="textSecondary">
              Click to choose a video file
            </Typography>
          </Box>

          {/* Upload Button */}
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ py: 1.2, borderRadius: 2, fontWeight: "bold" }}
            onClick={uploadVideo}
            disabled={!file}
          >
            Upload
          </Button>

          {/* Video Preview */}
          {videoUrl && (
            <Box mt={3}>
              <video
                key={videoUrl}
              name="video"
                width="100%"
                controls
                style={{
                  borderRadius: "12px",
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                }}
                onLoadedMetadata={videoMetadata}
              >
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <Typography>
                
               {meta && `Duration: ${meta}`}
     

              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
