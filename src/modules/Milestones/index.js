// MilestonesDashboard.js
import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Grid,
  Paper,
  LinearProgress,
  Avatar,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  IconButton,
  RadioGroup,
  FormControlLabel,
  Radio
} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

const reviewersList = ["Arushi", "Sachi", "Rohit", "Priya"];

const initialForm = {
  title: "",
  description: "",
  reviewers: [],
  startDate: "",
  endDate: "",
  qualitativeTasks: [""],
  quantitativeTasks: [{ parameter: "", value: "", unit: "" }],
  progress: "week"
};

const MilestonesDashboard = () => {
  const [milestones, setMilestones] = useState([
    {
      title: "revenue growth",
      startDate: "Sep 20, 2024",
      endDate: "Nov 20, 2024",
      qualitative: 100,
      quantitative: 5,
      quantitativeTotal: 100,
      owner: "Arushi (+1)"
    },
    {
      title: "cjghjfhj",
      startDate: "Feb 2, 913",
      endDate: "Feb 2, 1113",
      qualitative: null,
      quantitative: null,
      quantitativeTotal: null,
      owner: "Arushi"
    }
  ]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setForm(initialForm);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleReviewerChange = (e) => {
    setForm((prev) => ({ ...prev, reviewers: e.target.value }));
  };

  // Qualitative Tasks
  const handleQualitativeChange = (idx, value) => {
    const updated = [...form.qualitativeTasks];
    updated[idx] = value;
    setForm((prev) => ({ ...prev, qualitativeTasks: updated }));
  };
  const addQualitative = () => setForm((prev) => ({ ...prev, qualitativeTasks: [...prev.qualitativeTasks, ""] }));
  const removeQualitative = (idx) => {
    const updated = form.qualitativeTasks.filter((_, i) => i !== idx);
    setForm((prev) => ({ ...prev, qualitativeTasks: updated }));
  };

  // Quantitative Tasks
  const handleQuantitativeChange = (idx, field, value) => {
    const updated = [...form.quantitativeTasks];
    updated[idx][field] = value;
    setForm((prev) => ({ ...prev, quantitativeTasks: updated }));
  };
  const addQuantitative = () => setForm((prev) => ({ ...prev, quantitativeTasks: [...prev.quantitativeTasks, { parameter: "", value: "", unit: "" }] }));
  const removeQuantitative = (idx) => {
    const updated = form.quantitativeTasks.filter((_, i) => i !== idx);
    setForm((prev) => ({ ...prev, quantitativeTasks: updated }));
  };

  // Progress reporting
  const handleProgressChange = (e) => setForm((prev) => ({ ...prev, progress: e.target.value }));

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setMilestones((prev) => [
      ...prev,
      {
        title: form.title,
        startDate: form.startDate,
        endDate: form.endDate,
        qualitative: form.qualitativeTasks.length > 0 ? 0 : null,
        quantitative: form.quantitativeTasks.length > 0 ? 0 : null,
        quantitativeTotal: 100,
        owner: form.reviewers.join(", ")
      }
    ]);
    handleClose();
  };

  return (
    <Box sx={{ p: 3, bgcolor: "#f8f9fb", minHeight: "100vh" }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h5" fontWeight="bold" style={{color:"#6366F1",fontSize:" 2.125rem"}}>
          Milestones
        </Typography>
        <Button variant="contained" style={{backgroundColor:"#6366F1",color:"white"}} onClick={handleOpen}>
          + Add Milestone
        </Button>
      </Box>
      {/* Add Milestone Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>Add Milestone</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Title *"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  required
                  fullWidth
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Brief Description*"
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  required
                  fullWidth
                  multiline
                  minRows={2}
                  sx={{ mb: 2 }}
                />
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Reviewers</InputLabel>
                  <Select
                    multiple
                    value={form.reviewers}
                    onChange={handleReviewerChange}
                    label="Reviewers"
                  >
                    {reviewersList.map((r) => (
                      <MenuItem key={r} value={r}>{r}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      label="Start Date*"
                      name="startDate"
                      type="date"
                      value={form.startDate}
                      onChange={handleFormChange}
                      InputLabelProps={{ shrink: true }}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="Target Date*"
                      name="endDate"
                      type="date"
                      value={form.endDate}
                      onChange={handleFormChange}
                      InputLabelProps={{ shrink: true }}
                      required
                      fullWidth
                    />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2 }}>
                  <Typography fontWeight={500} mb={1}>Progress reporting *</Typography>
                  <RadioGroup row value={form.progress} onChange={handleProgressChange}>
                    <FormControlLabel value="week" control={<Radio />} label="Every Week" />
                    <FormControlLabel value="month" control={<Radio />} label="Every Month" />
                    <FormControlLabel value="quarter" control={<Radio />} label="Every Quarter" />
                  </RadioGroup>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Box sx={{ borderLeft: { sm: '1px dashed #ddd' }, pl: 2 }}>
                  <Typography fontWeight={500} mb={1}>Qualitative Tasks *</Typography>
                  {form.qualitativeTasks.map((task, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <TextField
                        placeholder="Eg. Hire a developer to create CRM."
                        value={task}
                        onChange={e => handleQualitativeChange(idx, e.target.value)}
                        fullWidth
                        sx={{ mr: 1 }}
                      />
                      {form.qualitativeTasks.length > 1 && (
                        <IconButton onClick={() => removeQualitative(idx)}><DeleteIcon color="error" /></IconButton>
                      )}
                    </Box>
                  ))}
                  <Button onClick={addQualitative} size="small" sx={{ mb: 2 }}>+ Add</Button>
                  <Typography fontWeight={500} mb={1}>Quantitative Tasks *</Typography>
                  {form.quantitativeTasks.map((task, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                      <TextField
                        placeholder="Parameter"
                        value={task.parameter}
                        onChange={e => handleQuantitativeChange(idx, 'parameter', e.target.value)}
                        sx={{ width: '35%' }}
                      />
                      <TextField
                        placeholder="Quantified value"
                        value={task.value}
                        onChange={e => handleQuantitativeChange(idx, 'value', e.target.value)}
                        sx={{ width: '30%' }}
                      />
                      <TextField
                        placeholder="Unit"
                        value={task.unit}
                        onChange={e => handleQuantitativeChange(idx, 'unit', e.target.value)}
                        sx={{ width: '25%' }}
                      />
                      {form.quantitativeTasks.length > 1 && (
                        <IconButton onClick={() => removeQuantitative(idx)}><DeleteIcon color="error" /></IconButton>
                      )}
                    </Box>
                  ))}
                  <Button onClick={addQuantitative} size="small">+ Add</Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" onClick={handleSubmit} variant="contained">Submit</Button>
        </DialogActions>
      </Dialog>
      {/* Sub-header */}
      <Typography sx={{ mb: 2 }}>
        You have <strong>0</strong> active milestones
      </Typography>

      {/* Search */}
      <TextField
        size="small"
        placeholder="Search a milestone"
        sx={{ mb: 3, width: 250 }}
      />

      {/* Milestone Table */}
      <Paper elevation={0} sx={{ p:2 }}>
        <Grid container spacing={2} sx={{ fontWeight: "bold", mb: 1 }}>
          <Grid item xs={12} sm={3}>
            Title
          </Grid>
          <Grid item xs={12} sm={3}>
            Start Date/ Target Date
          </Grid>
          <Grid item xs={12} sm={2}>
            Qualitative Tasks
          </Grid>
          <Grid item xs={12} sm={2}>
            Quantitative Tasks
          </Grid>
          <Grid item xs={12} sm={2} />
        </Grid>

        {milestones.map((m, idx) => (
        <Grid
  container
  spacing={2}
  key={idx}
  alignItems="center"
  sx={{
    py: 3,
    px: 2,
    borderRadius: 2,
    mb: 2,
    mt:3,
    background: idx % 2 === 0 ? "#fefefe" : "#f3f8ff",
    border: "1px solid #e0e0e0",
    boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
    transition: "all 0.3s ease-in-out",
    "&:hover": {
      backgroundColor: "#e8f4ff",
      transform: "translateY(-2px)",
    },
  }}
>
  {/* Title and Owner */}
  <Grid item xs={12} sm={3}>
    <Typography
      sx={{
        fontWeight: "bold",
        fontSize: "1rem",
        color: "#fb8c00",
        display: "flex",
        alignItems: "center",
        mb: 0.5,
      }}
    >
      🔖 {m.title}
    </Typography>
    <Typography
      variant="body2"
      sx={{
        display: "flex",
        alignItems: "center",
        color: "#666",
      }}
    >
      <Avatar
        sx={{
          width: 24,
          height: 24,
          mr: 1,
          bgcolor: "#1976d2",
          fontSize: "0.8rem",
        }}
      >
        {m.owner?.[0]?.toUpperCase() || "U"}
      </Avatar>
      {m.owner}
    </Typography>
  </Grid>

  {/* Dates */}
  <Grid item xs={12} sm={3}>
    <Typography variant="body2" color="text.secondary">
      📅 <strong>Start:</strong> {m.startDate}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      🏁 <strong>End:</strong> {m.endDate}
    </Typography>
  </Grid>

  {/* Qualitative Progress */}
  <Grid item xs={12} sm={2}>
    {m.qualitative !== null ? (
      <Box sx={{ textAlign: "center", position: "relative" }}>
        <Typography variant="caption" sx={{ fontWeight: 600, mb: 0.5 }}>
          💬 Progress
        </Typography>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: 10,
            borderRadius: 5,
            backgroundColor: "#eee",
          }}
        >
          <LinearProgress
            variant="determinate"
            value={m.qualitative}
            sx={{
              height: "100%",
              borderRadius: 5,
              backgroundColor: "#eee",
              "& .MuiLinearProgress-bar": {
                background: "linear-gradient(90deg, #fb8c00, #fdd835)",
              },
            }}
          />
          <Typography
            variant="caption"
            sx={{
              position: "absolute",
              top: -30,
              left: "50%",
              transform: "translateX(-50%)",
              fontWeight: 600,
              fontSize: "0.75rem",
              color: "#555",
            }}
          >
            {m.qualitative}%
          </Typography>
        </Box>
      </Box>
    ) : (
      <Typography textAlign="center" color="text.disabled">
        N/A
      </Typography>
    )}
  </Grid>

  {/* Quantitative Progress */}
  <Grid item xs={12} sm={2}>
    {m.quantitative !== null && m.quantitativeTotal !== null ? (
      <Box>
        <Typography variant="caption" sx={{ fontWeight: 600 }}>
          📊 Completed
        </Typography>
        <LinearProgress
          variant="determinate"
          value={(m.quantitative / m.quantitativeTotal) * 100}
          sx={{
            height: 10,
            borderRadius: 5,
            backgroundColor: "#eee",
            "& .MuiLinearProgress-bar": {
              background: "linear-gradient(90deg, #43a047, #81c784)",
            },
          }}
        />
      </Box>
    ) : (
      <Typography textAlign="center" color="text.disabled">
        N/A
      </Typography>
    )}
  </Grid>

  {/* Actions */}
  <Grid item xs={12} sm={2} sx={{ textAlign: "right" }}>
    <Button
      variant="outlined"
      size="small"
      sx={{
        textTransform: "none",
        color: "#1976d2",
        borderColor: "#1976d2",
        mr: 1,
        fontWeight: 500,
        borderRadius: 2,
        "&:hover": {
          backgroundColor: "#e3f2fd",
          borderColor: "#1565c0",
        },
      }}
    >
      Details
    </Button>
    <IconButton
      color="error"
      onClick={() =>
        setMilestones((milestones) =>
          milestones.filter((_, i) => i !== idx)
        )
      }
    >
      <DeleteIcon />
    </IconButton>
  </Grid>
</Grid>

        ))}
      </Paper>
    </Box>
  );
};

export default MilestonesDashboard;
