import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Box, Typography, Button, IconButton, Paper, Stack } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";

export default function DragDropFileUpload({ onFilesUpload }) {
  const [files, setFiles] = useState([]);

  // Handle File Drop
  const onDrop = (acceptedFiles) => {
    const updatedFiles = [...files, ...acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }))];

    setFiles(updatedFiles);
    onFilesUpload && onFilesUpload(updatedFiles.map(f => f.file));
  };

  // Handle File Deletion
  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "image/*, application/pdf",
    multiple: true
  });

  return (
    <Box sx={{ width: "100%" }}>
      {/* Drag and Drop Area */}
      <Paper
        {...getRootProps()}
        sx={{
          border: "2px dashed #2196f3",
          padding: 3,
          textAlign: "center",
          cursor: "pointer",
          backgroundColor: "#f5f5f5"
        }}
      >
        <input {...getInputProps()} />
        <CloudUploadIcon sx={{ fontSize: 50, color: "#2196f3" }} />
        <Typography variant="h6">Drag & Drop files here or click to upload</Typography>
        <Typography variant="body2" color="textSecondary">(Only images & PDFs are allowed)</Typography>
      </Paper>

      {/* File Previews */}
      {files.length > 0 && (
        <Box mt={2}>
          <Typography variant="h6">Uploaded Files</Typography>
          <Stack spacing={1}>
            {files.map((file, index) => (
              <Paper key={index} sx={{ display: "flex", alignItems: "center", padding: 1 }}>
                <Typography variant="body1" sx={{ flex: 1 }}>
                  {file.file.name}
                </Typography>
                {file.preview && (
                  <img src={file.preview} alt="preview" width={50} height={50} style={{ borderRadius: 5 }} />
                )}
                <IconButton onClick={() => removeFile(index)} color="error">
                  <DeleteIcon />
                </IconButton>
              </Paper>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
