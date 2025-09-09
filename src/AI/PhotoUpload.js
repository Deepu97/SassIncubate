import React, { useState, useCallback } from 'react';
import {
  Box,
  Button,
  Typography,
  IconButton,
  Stack,
  Paper,
  LinearProgress,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { CloudUpload, Delete, InsertDriveFile, Image } from '@mui/icons-material';

const ImageUpload = ({
  onFileUpload,
  multiple = false,
  maxSizeMB = 5,
  acceptedFileTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  disabled = false
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);
const[result,setResult]=useState(null);
const[gst,setGst]=useState(null);
const[name,setname]=useState(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const validateFile = (file) => {
    // Check file type
    if (!acceptedFileTypes.includes(file.type)) {
      setError(`File type not supported. Supported types: ${acceptedFileTypes.join(', ')}`);
      return false;
    }

    // Check file size (in bytes)
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File too large. Maximum size: ${maxSizeMB}MB`);
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setError(null);

    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const handleFileInput = (e) => {
    setError(null);
    const selectedFiles = Array.from(e.target.files);
    processFiles(selectedFiles);
  };

  const processFiles = (fileList) => {
    const validFiles = fileList.filter(validateFile);
   
   

    if (validFiles.length === 0) return;

    if (!multiple) {
      setFiles(validFiles.slice(0, 1));
      if (validFiles.length > 0) {
        console.log('Uploaded file:', validFiles[0]);
         handleAiIntegration(validFiles[0]);
      }
    } else {
      setFiles((prev) => [...prev, ...validFiles]);
      if (validFiles.length > 0) {
        validFiles.forEach(file => console.log('Uploaded file:', file));
      }
    }

    // Simulate upload progress (replace with actual upload logic)
    simulateUpload(validFiles);
  };

  const simulateUpload = (filesToUpload) => {
    let progress = 0;
    console.log(files);
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) {
        clearInterval(interval);
        setUploadProgress(0);
        if (onFileUpload) onFileUpload(filesToUpload);
      } else {
        setUploadProgress(progress);
      }
    }, 200);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const getFileIcon = (file) => {
    if (file.type.startsWith('image/')) {
      return <Image color="primary" />;
    }
    return <InsertDriveFile color="action" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
////convert image into base 64
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file); // this creates base64 string
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}


  /// Ai integration 
  async function handleAiIntegration(file) {
    const base64Image = await toBase64(file);
     const data = {
  
    image: base64Image, // This is a base64 encoded string
  };
    const res= await fetch('http://localhost:3003/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
    console.log(res);
    if (res.ok) {
      const result = await res.json();
      console.log('AI Integration Result:', result);
        // setResult(result.extracted.details[0].value);
    //    setGst(result.extracted["Registration Certificate"]["Registration Number"]);
     const extractedData = result.extracted;
    console.log(extractedData.Legal_name);
    console.log(extractedData.Registration_no );
    console.log(extractedData.Constitution_of_Bussiness);
    console.log(extractedData.Address);
      // Handle the result as needed
    } else {
      console.error('AI Integration failed:', res.statusText);
      setError('AI Integration failed. Please try again.');
    }
  

  }

  return (
    <Box sx={{ width: '100%' }}>
    <div>
        <h1>
    {result ? `Gst Number: ${result}` : 'Upload Document' }
</h1>
<h1>{name?`Name : ${name}`:""}</h1>
    </div>

        
      <Paper
        variant="outlined"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        sx={{
          p: 3,
          border: `2px dashed ${isDragging ? theme.palette.primary.main : theme.palette.divider}`,
          backgroundColor: isDragging ? theme.palette.action.hover : 'background.paper',
          transition: 'all 0.3s ease',
          textAlign: 'center',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.7 : 1
        }}
      >
        <input
          type="file"
          id="file-upload"
          accept={acceptedFileTypes.join(',')}
          multiple={multiple}
          onChange={handleFileInput}
          style={{ display: 'none' }}
          disabled={disabled}
        />
        <label htmlFor="file-upload">
          <Stack alignItems="center" spacing={2}>
            <CloudUpload fontSize="large" color={isDragging ? 'primary' : 'action'} />
            <Typography variant="h6" component="div">
              {isDragging ? 'Drop files here' : 'Drag & drop files or click to browse'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {multiple ? (
                `Supports ${acceptedFileTypes.join(', ')}. Max size: ${maxSizeMB}MB per file`
              ) : (
                `Supports ${acceptedFileTypes.join(', ')}. Max size: ${maxSizeMB}MB`
              )}
            </Typography>
            <Button
              variant="contained"
              component="span"
              disabled={disabled}
              sx={{ mt: 1 }}
            >
              Select Files
            </Button>
          </Stack>
        </label>
      </Paper>

      {error && (
        <Typography color="error" variant="body2" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}

      {uploadProgress > 0 && uploadProgress < 100 && (
        <Box sx={{ mt: 2 }}>
          <LinearProgress variant="determinate" value={uploadProgress} />
          <Typography variant="caption" color="text.secondary">
            Uploading... {Math.round(uploadProgress)}%
          </Typography>
        </Box>
      )}

      {files.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Selected Files ({files.length})
          </Typography>
          <Stack spacing={2}>
            {files.map((file, index) => (
              <Paper
                key={index}
                variant="outlined"
                sx={{
                  p: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  {file.type.startsWith('image/') ? (
                    <Box
                      component="img"
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      sx={{
                        width: 60,
                        height: 60,
                        objectFit: 'cover',
                        borderRadius: 1
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'action.hover',
                        borderRadius: 1
                      }}
                    >
                      {getFileIcon(file)}
                    </Box>
                  )}
                  <Box>
                    <Typography variant="body1" noWrap sx={{ maxWidth: isMobile ? 150 : 300 }}>
                      {file.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatFileSize(file.size)}
                    </Typography>
                  </Box>
                </Box>
                <IconButton
                  onClick={() => removeFile(index)}
                  color="error"
                  disabled={disabled}
                >
                  <Delete />
                </IconButton>
              </Paper>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default ImageUpload;