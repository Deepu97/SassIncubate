import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  TextField,
  Button,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  IconButton,
  Grid,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ImageList,
  ImageListItem,
  Box,
  Alert,
} from "@mui/material";
import { motion } from "framer-motion";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function LinkedInPostsFeed({
  apiEndpoint = "http://localhost:4000/api/scrape",
}) {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetch(apiEndpoint)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!mounted) return;
        const norm = (data || []).map((p) => ({
          id: p.id ?? Math.random().toString(36).slice(2, 9),
          content: String(p.content ?? "").trim(),
          images: Array.isArray(p.images) ? p.images : [],
        }));
        setPosts(norm);
        setFiltered(norm);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message);
        setLoading(false);
      });

    return () => (mounted = false);
  }, [apiEndpoint]);

  useEffect(() => {
    if (!q) return setFiltered(posts);
    const lower = q.toLowerCase();
    setFiltered(
      posts.filter(
        (p) =>
          p.content.toLowerCase().includes(lower) ||
          p.images.some((src) => src.toLowerCase().includes(lower))
      )
    );
  }, [q, posts]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <AppBar position="static" color="primary" sx={{ mb: 4, borderRadius: 2 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            LinkedIn Posts
          </Typography>
          <TextField
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search posts..."
            size="small"
            variant="outlined"
            sx={{ bgcolor: "white", borderRadius: 1, mr: 2 }}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: "grey.600" }} />,
            }}
          />
          <Button
            variant="contained"
            color="secondary"
            onClick={() => setQ("")}
          >
            Clear
          </Button>
        </Toolbar>
      </AppBar>

      {/* Loader */}
      {loading ? (
        <Box display="flex" justifyContent="center" my={6}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">Error: {error}</Alert>
      ) : filtered.length === 0 ? (
        <Alert severity="warning">No posts found.</Alert>
      ) : (
        <Grid container spacing={3}>
          {filtered.map((post) => (
            <Grid item xs={12} key={post.id}>
              <motion.div layout whileHover={{ translateY: -3 }}>
                <Card>
                  <CardHeader
                    avatar={<Avatar sx={{ bgcolor: "primary.main" }}>LI</Avatar>}
                    title="LinkedIn User"
                    subheader={`Post ID: ${post.id}`}
                    action={
                      <IconButton onClick={() => setActive(post)}>
                        <OpenInNewIcon />
                      </IconButton>
                    }
                  />
                  <CardContent>
                    <Typography
                      variant="body1"
                      sx={{ whiteSpace: "pre-line", mb: 2 }}
                    >
                      {post.content}
                    </Typography>

                    {post.images && post.images.length > 0 && (
                      <ImageList cols={2} gap={8}>
                        {post.images.slice(0, 4).map((src, i) => (
                          <ImageListItem
                            key={i}
                            sx={{ cursor: "pointer" }}
                            onClick={() => setActive({ ...post, current: i })}
                          >
                            <img
                              src={src}
                              alt={`post-${i}`}
                              loading="lazy"
                              style={{
                                borderRadius: "8px",
                                objectFit: "cover",
                                height: "180px",
                                width: "100%",
                              }}
                            />
                          </ImageListItem>
                        ))}
                      </ImageList>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Modal Dialog */}
      <Dialog
        open={!!active}
        onClose={() => setActive(null)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          Post Details
          <IconButton
            aria-label="close"
            onClick={() => setActive(null)}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {active && (
            <>
              <Typography
                variant="body1"
                sx={{ mb: 2, whiteSpace: "pre-line" }}
              >
                {active.content}
              </Typography>

              {active.images && active.images.length > 0 && (
                <ImageList cols={3} gap={8}>
                  {active.images.map((src, i) => (
                    <ImageListItem key={i}>
                      <img
                        src={src}
                        alt={`modal-${i}`}
                        loading="lazy"
                        style={{
                          borderRadius: "8px",
                          objectFit: "cover",
                          height: "200px",
                          width: "100%",
                        }}
                      />
                    </ImageListItem>
                  ))}
                </ImageList>
              )}
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setActive(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
