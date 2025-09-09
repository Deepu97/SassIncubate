import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  TextField,
  InputAdornment,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Button,
  Icon,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/Download';

const ReportCard = ({ report }) => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <CardMedia
      component="img"
      height="140"
      image={report.thumbnail}
      alt={report.title}
    />
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography gutterBottom variant="h6" component="div">
        {report.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Courtesy: <Typography component="span" color="primary">{report.source}</Typography>
      </Typography>
      <Button
        startIcon={<DownloadIcon />}
        size="small"
        color="primary"
        href={report.downloadUrl}
        target="_blank"
      >
        Download
      </Button>
    </CardContent>
  </Card>
);

const ResourceReports = ({ reportsData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('');
  const [filteredReports, setFilteredReports] = useState(reportsData);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    filterReports(event.target.value, filterIndustry);
  };

  const handleIndustryFilterChange = (event) => {
    setFilterIndustry(event.target.value);
    filterReports(searchTerm, event.target.value);
  };

  const filterReports = (search, industry) => {
    const searchLower = search.toLowerCase();
    const newFilteredReports = reportsData.filter((report) => {
      const titleMatch = report.title.toLowerCase().includes(searchLower);
      const industryMatch = !industry || report.source.toLowerCase().includes(industry.toLowerCase()); // Adjust based on your actual industry data
      return titleMatch && industryMatch;
    });
    setFilteredReports(newFilteredReports);
  };

  // Extract unique industries for the filter dropdown (adjust based on your data)
  const industries = [...new Set(reportsData.map(report => report.source))];
  industries.unshift(''); // Add an empty option for "All Industries"

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Reports
      </Typography>
      <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            placeholder="Search reports..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth>
            <InputLabel id="industry-filter-label">Filter by industry</InputLabel>
            <Select
              labelId="industry-filter-label"
              id="industry-filter"
              value={filterIndustry}
              label="Filter by industry"
              onChange={handleIndustryFilterChange}
            >
              {industries.map((industry) => (
                <MenuItem key={industry} value={industry}>
                  {industry || 'All Industries'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={2}>
          {/* Optional: Any other filter or button */}
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        {filteredReports.map((report) => (
          <Grid item key={report.id} xs={12} sm={6} md={4} lg={3}>
            <ReportCard report={report} />
          </Grid>
        ))}
        {filteredReports.length === 0 && (
          <Grid item xs={12}>
            <Typography variant="subtitle1" color="textSecondary">
              No reports found matching your criteria.
            </Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

// Example usage with your data (replace with your actual data fetching)
const reportsData = [
  {
    "id": 1,
    "title": "India Cybersecurity Industry",
    "thumbnail": "https://cdn.incubate.com/demo.incubate.com/report_downloads/thumbnails/0f403deb0233365462745a7c34c76c58.45?tr=w-250,h-130",
    "source": "DSCI",
    "downloadUrl": "/path/to/download1.pdf"
  },
  {
    "id": 2,
    "title": "Harnessing the power of Generative AI",
    "thumbnail": "https://cdn.incubate.com/demo.incubate.com/report_downloads/thumbnails/99dae4dfcc702ee4d349c021c27852bb.52?tr=w-250,h-130",
    "source": "Nasscom",
    "downloadUrl": "/path/to/download2.pdf"
  },
  {
    "id": 3,
    "title": "Oncology segment - MedTech & HealthTech play to improve outcome",
    "thumbnail": "https://cdn.incubate.com/demo.incubate.com/report_downloads/thumbnails/8402fdb9f1f4284be39808744b384c14.56?tr=w-250,h-130",
    "source": "PGA Labs",
    "downloadUrl": "/path/to/download3.pdf"
  },
  {
    "id": 4,
    "title": "US GTM : Strategies to close enterprise deals in the U.S. and retain them",
    "thumbnail": "https://cdn.incubate.com/demo.incubate.com/report_downloads/thumbnails/04be3e1a76fc05a330ac52d489a4be5c.58?tr=w-250,h-130",
    "source": "Docket",
    "downloadUrl": "/path/to/download4.pdf"
  },
];

const ReportsPage = () => {
  return <ResourceReports reportsData={reportsData} />;
};

export default ReportsPage;