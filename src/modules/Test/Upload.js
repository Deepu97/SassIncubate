import React, { useState } from "react";
import { DropzoneDialog } from "mui-file-dropzone";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import FormHelperText from "@mui/material/FormHelperText";
import { FiUpload } from "react-icons/fi";
const DynamicFileUpload = (props) => {
  const {
    field_label,
    acceptfile = ["image/jpeg", "image/png", "image/bmp"],
    field_placeholder,
    field_helperText,
    field_mandatory = false,
    field_maxvalue,
  } = props;

  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  const handleSave = (selectedFiles) => {
    if (field_maxvalue && selectedFiles.length > field_maxvalue) {
      setError(`Maximum ${field_maxvalue} files allowed.`);
      return;
    }
    setFiles(selectedFiles);
    setOpen(false);
  };

  return (
    <div>
      {field_label && <Typography variant="h6">{field_label}</Typography>}
      <Button variant="contained" onClick={() => setOpen(true)} startIcon={<FiUpload />}>Upload File</Button>
      <DropzoneDialog
        open={open}
        // onSave={handleSave}
        acceptedFiles={acceptfile}
        showPreviews={true}
        maxFileSize={5000000}
        onClose={() => setOpen(false)}
      />
      {field_helperText && <FormHelperText>{field_helperText}</FormHelperText>}
      {error && <Typography color="error">{error}</Typography>}
    </div>
  );
};

export default DynamicFileUpload;
