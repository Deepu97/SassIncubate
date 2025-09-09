import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Container, 
  Grid, 
  Typography, 
  TextField, 
  Button, 
  Card, 
  CardContent, 
  CardActions, 
  Box, 
  Chip,
  ToggleButtonGroup,
  ToggleButton,
  InputAdornment,
  Avatar,
  InputLabel,
  Select,
  MenuItem,
  FormControl
} from '@mui/material';
import { 
  Search, 
  GridView, 
  ViewList,
  FilterList,
  CalendarToday
} from '@mui/icons-material';

// ... (keep your existing programData array)
export const programData = [
  {
    id: 1,
    title: "UPES Incubation",
    description: "fghvjbk,mhnvc",
    deadline: "May 23, 2025",
    company:"howdy",
    initials: "UI",
        image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAkFBMVEUKEyLx8fIAAAD7+/z19fb4+PkGESEAABgADh/9/f4AAAkAABMAABAAABYACx3v8PHk5ebIyctkZmoAAAzc3d6Vl5oIEB1KTVKBg4a7vL6vsLKjpKdqbHAAAAUTGSR1d3snKzMgJS6Jio07PkRgYmc0Nz6QkpZISlBzdXnV1dcnKjNaXWMbHyk7PUTDw8Xf4OGvfTvCAAAEk0lEQVR4nO3afXeaMBQG8BICEhF02vrSVdeu7brObvv+325EhNyLqT3aeUhynt8fO5b1bMQE8twLV1cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfGvV9Apcmfoi+T+Gyhku1XPd9EpdU3idRcl/2fRoXJF5lJK8DXqfiJomiKPka7BAHLyrS1Mug71O5jFRMotpEpH2fzEWI22Q/wuQ2yHWaP6mooaYBbvzZfBwRm6zvE/rvxBdJBii/BLdO18uYTmEUhxZtdJjhkuewoo24lp0RBhZt6jDTmcSQok0TZriAok06nJCpMx8nw1CijQkz1QB/ks+hRJvRndko4htxQ366CyLaZBsTZuSrSHWN2BgHEW1omEneyqvyl5nEIKLNkIQZ9W22O2LurPFy2PcJflZ5T2bsTz1jdFZj37s2KQ0z47y+6rK52TGqaOP3lsHunNN8f7Rzd+31DD9psDBDobsf3SHjhcfRxnRmquVImzMs5fjctWFTxVLoe5PrmWOXWxDRJtuQW+Zrd55otPG1a8O2vYfuthdAtKFhhkSXwQd/74/ywTpHw207luNz7D4WZubNdVZs1bbYf6YdVA+7NvYwk47Gcjxqtr986nG0Kez7nVjJSK7Mj/5Gm3Q2adeoNO2Y0Z2um9TPZvurog35tZlP0cYeZrJ5PR7ZXpaDF0+jTW4PM83Nk9xaebTJ7f+ce7KyPWsaZsT3prZX381B2gyf+xJtup2Z2uA36SM+Niu3fDBHvYk2LKzsOjMaq/ZJZe9htKGPmZrOTEV8pY8uyEML8YfMuA9dG94PJWGm8/zQHm1ePaiG2d3xqQ0zgj3j1oNfexpt3inexergCamn0YY2YEhnpg4znGore9rOiSZrt9cpmw6zJWy6T4B338Cm3Uj8iTYfhJnOCD2MNqyZTcNMbBlgNRb/og0LMw+2MMORaHPvRbRhD5XsYaazTu3RRrkabd4NM/Y1uvse7NHG1QdSrDNTNtdSuTATKyf1n+b31KIZSyfa9DWIY+xhhrZ+5V+hP0rzVdChOB9tBot3XrIon5vxJI/raueP79bPza9K+uoXe2VjURz+F/3iLReWn8X+JqI3B7FSVVprtg/++h5/UuXcuzZ0AtQjz5b1JrJbkWlxXaTtkc62MHg0l6xz0Safko2iexHVHSi5q/YzoW9B2S7Gye7WTi9lNXUq2mRvpH4/vBHqF6AVe4Smo7jaHoyB1pbyzaVokxbHG/TiVq340eqCtKxDVj0XTl2JrCw8fK2yKvwLPiNpbinnaafDuUKRnpx5+NJKZ90llx22uIutOvY19Yy/ODM/Z4Gl/FmUU2tUoxWEWp5zH8xJcE9+O7ZGNdPSPrNjRrp0pCnukrY6TDbnlQblZr8MXK0Qs303RrWl4alm3+plIF19N6PuqJHS8GR1kajcfb9GP+Ilfe7TZTo5yJWba1TTnW1aGp4uf4qjsXsbhVEsbFnsFFW+c680pMTyrM3eSMulu2t0J//sCkudKpoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAn/wB2GjnsJPDbhQAAAABJRU5ErkJggg=="
  },
  {
    id: 2,
    title: "MBRIF Cohort 10 Application",
    description: "MBRIF Innovation Accelerator helps high-potential startups grow with expert mentorship, funding access, and tailored support in the UAE and beyond.",
    deadline: "May 30, 2025",
    company:"MBRIF"
  
  },
  {
    id: 3,
    title: "MSME Honours - 2025",
    description: "Celebrating businesses making an impact! | Apply Today",
    deadline: "May 31, 2025",
    initials: "MH",
    company:"MSME Honours"
      
  },
  {
    id: 4,
    title: "Tally - MSME Honours 2025",
    description: "Celebrating businesses making an impact! | Apply Today",
    deadline: "May 31, 2025",
    initials: "T-M"
  },
  {
    id: 5,
    title: "ICON Ninja program - NEC",
    description: "NEC is one of the largest IT companies with more than 120 years of history, headquartered in Tokyo, Japan. NEC India, a 100% subsidiary of NEC.",
    deadline: "Jun 24, 2025",
    initials: "INP"
  },
  {
    id: 6,
    title: "Call for applications",
    description: "Leap to unicorn | Climate tech | Agri tech | Funding",
    deadline: "Feb 10, 2026",
    initials: "CFA"
  },
  {
    id: 7,
    title: "Advaya",
    description: "feqgv",
    initials: "A"
  },
  {
    id: 8,
    title: "Boot Camp",
    description: "zaxs",
    initials: "BC"
  },
  {
    id: 9,
    title: "Favcy Cohort 1",
    description: "ghdhdjhbjvfjmf",
    initials: "FC1"
  },
  {
    id: 10,
    title: "fsdbeabeb",
    description: "wdwqd",
    initials: "F"
  },
  {
    id: 11,
    title: "Incubation",
    description: "dvfvfe",
    initials: "I"
  },
  {
    id: 12,
    title: "Incubation",
    description: "mvlmer",
    initials: "I"
  },
  {
    id: 13,
    title: "incubation program",
    description: "cece",
    initials: "IP"
  },
  {
    id: 14,
    title: "Incubation program",
    description: "fghj",
    initials: "IP"
  },
  {
    id: 15,
    title: "ISBA Hub Membership FY25-26",
    description: "asdfg",
    initials: "IHM"
  },
  {
    id: 16,
    title: "Jain Launch Cohort 1",
    description: "Electric Vechilces",
    initials: "JLC"
  },
  {
    id: 17,
    title: "open innovation",
    description: "dcdvffb",
    initials: "OI"
  },
  {
    id: 18,
    title: "Open innovation",
    description: "cdvd",
    initials: "OI"
  },
  {
    id: 19,
    title: "SIIC IIT Kanpur Incubation Programme",
    description: "Step into a world-leading Incubator for seed and pre-seed startups.",
    initials: "SIK"
  },
  {
    id: 20,
    title: "Test",
    description: "test",
    initials: "T"
  },
  {
    id: 21,
    title: "Test event",
    description: "ghjk",
    initials: "TE"
  },
  {
    id: 22,
    title: "Test sine",
    description: "sderty",
    initials: "TS"
  }
];
const ProgramsPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [filter, setFilter] = useState('active');
  const [input, setInput] = useState({
    search: "",
    select: "title" // Default to title filter
  });
  const [filteredData, setFilteredData] = useState(programData); // Initialize with all programs

  function handleChange(e) {
    const { name, value } = e.target;
    
    setInput(prev => ({
      ...prev,
      [name]: value
    }));

    // Filter based on current state
    const searchTerm = name === 'search' ? value.toLowerCase() : input.search.toLowerCase();
    const filterField = name === 'select' ? value : input.select;

    const filtered = programData.filter((ele) => {
      const fieldValue = String(ele[filterField] || '').toLowerCase();
      return fieldValue.includes(searchTerm);
    });

    setFilteredData(filtered);
  }

  const handleViewModeChange = (event, newViewMode) => {
    if (newViewMode !== null) {
      setViewMode(newViewMode);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 4,
        flexWrap: 'wrap',
        gap: 2
      }}>
        <Typography variant="h4" sx={{ fontWeight: '700',fontSize: ' 2.125rem',color:"#6366F1", }}>
          Programs
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          href="/call-for-applications/applied"
          sx={{ ml: 'auto' }}
        >
          My Applications
        </Button>
      </Box>

      {/* Search & Filters Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: 2, 
          alignItems: 'center',
          mb: 2
        }}>
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel id="filter-select-label">Filter By</InputLabel>
            <Select
              labelId="filter-select-label"
              id="filter-select"
              name="select"
              value={input.select}
              label="Filter By"
              onChange={handleChange}
            >
              <MenuItem value="title">Title</MenuItem>
              <MenuItem value="company">Company</MenuItem>
              <MenuItem value="Role">Role</MenuItem>
            </Select>
          </FormControl>
          
          <TextField
            fullWidth
            name='search'
            placeholder="Search programs..."
            variant="outlined"
            value={input.search}
            onChange={handleChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
              sx: {
                backgroundColor: 'background.paper',
                borderRadius: 2
              }
            }}
            sx={{ 
              flexGrow: 1,
              maxWidth: 500
            }}
          />
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip
              label="Active"
              clickable
              color={filter === 'active' ? 'primary' : 'default'}
              onClick={() => setFilter('active')}
            />
            <Chip
              label="Past"
              clickable
              color={filter === 'past' ? 'primary' : 'default'}
              onClick={() => setFilter('past')}
            />
          </Box>
          
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={handleViewModeChange}
            aria-label="view mode"
            size="small"
          >
            <ToggleButton value="grid" aria-label="grid view">
              <GridView />
            </ToggleButton>
            <ToggleButton value="list" aria-label="list view">
              <ViewList />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* Programs Section */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          {filter === 'active' ? 'Active Programs' : 'Past Programs'}
        </Typography>
        
        {filteredData.length > 0 ? (
          viewMode === 'grid' ? (
            <Grid container spacing={3}>
              {filteredData.map((program) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={program.id}>
                  <Card sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 6
                    }
                  }}>
                    {program.image ? (
                      <Box sx={{ 
                        height: 160,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                      }}>
                        <img 
                          src={program.image} 
                          alt={program.title}
                          style={{ 
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      </Box>
                    ) : (
                      <Box sx={{ 
                        height: 160,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'grey.100'
                      }}>
                        <Avatar sx={{ 
                          width: 80, 
                          height: 80,
                          bgcolor: 'primary.main',
                          fontSize: '1.5rem'
                        }}>
                          {program.initials}
                        </Avatar>
                      </Box>
                    )}
                    
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 'bold',
                        mb: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {program.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ 
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {program.description || 'No description available'}
                      </Typography>
                      {program.deadline && (
                        <Box sx={{ 
                          display: 'flex',
                          alignItems: 'center',
                          color: 'text.secondary',
                          mt: 'auto'
                        }}>
                          <CalendarToday fontSize="small" sx={{ mr: 1 }} />
                          <Typography variant="caption">
                            Deadline: {program.deadline}
                          </Typography>
                        </Box>
                      )}
                    </CardContent>
                    
                    <CardActions sx={{ p: 2 }}>
                      <Button 
                        component={Link}
                        to={`/programs/${program.id}`}
                        variant="contained" 
                        color="primary" 
                        fullWidth
                        size="small"
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {filteredData.map((program) => (
                <Card key={program.id} sx={{ 
                  display: 'flex',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 4
                  }
                }}>
                  {program.image ? (
                    <Box sx={{ 
                      width: 160,
                      minHeight: 160,
                      display: { xs: 'none', sm: 'flex' },
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden'
                    }}>
                      <img 
                        src={program.image} 
                        alt={program.title}
                        style={{ 
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </Box>
                  ) : (
                    <Box sx={{ 
                      width: 160,
                      minHeight: 160,
                      display: { xs: 'none', sm: 'flex' },
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'grey.100'
                    }}>
                      <Avatar sx={{ 
                        width: 60, 
                        height: 60,
                        bgcolor: 'primary.main',
                        fontSize: '1.25rem'
                      }}>
                        {program.initials}
                      </Avatar>
                    </Box>
                  )}
                  
                  <Box sx={{ 
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    p: 2
                  }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {program.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {program.description || 'No description available'}
                    </Typography>
                    
                    <Box sx={{ 
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mt: 'auto'
                    }}>
                      {program.deadline && (
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <CalendarToday fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            Deadline: {program.deadline}
                          </Typography>
                        </Box>
                      )}
                      
                      <Button 
                        component={Link}
                        to={`/programs/${program.id}`}
                        variant="contained" 
                        color="primary" 
                        size="small"
                        sx={{ ml: 'auto' }}
                      >
                        View Details
                      </Button>
                    </Box>
                  </Box>
                </Card>
              ))}
            </Box>
          )
        ) : (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            py: 8,
            textAlign: 'center'
          }}>
            <FilterList sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              No programs found matching your search
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Try adjusting your search or filter criteria
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default ProgramsPage;