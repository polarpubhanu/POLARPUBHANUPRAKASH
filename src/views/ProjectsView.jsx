import React, { useState } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Stack,
  Chip,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import VolunteerActivismRoundedIcon from '@mui/icons-material/VolunteerActivismRounded';
import PsychologyAltRoundedIcon from '@mui/icons-material/PsychologyAltRounded';
import SpaRoundedIcon from '@mui/icons-material/SpaRounded';
import { PROJECTS } from '../data/portfolioData';

const ICONS = {
  food: VolunteerActivismRoundedIcon,
  nlp: PsychologyAltRoundedIcon,
  cosmetics: SpaRoundedIcon,
};

export default function ProjectsView() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Grid container spacing={3}>
        {PROJECTS.map((project) => {
          const Icon = ICONS[project.iconKey] || PsychologyAltRoundedIcon;
          return (
            <Grid item xs={12} lg={6} key={project.id}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 3.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  p: { xs: 3, sm: 3.5 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2.5,
                        bgcolor: (t) => t.palette.custom.accentSoft,
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon />
                    </Box>
                    <Chip label={project.category} size="small" color="primary" variant="outlined" />
                  </Stack>

                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.4 }}>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, mb: 1.5 }}>
                    {project.subtitle}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 2.5 }}>
                    {project.summary}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 2.5 }}>
                    {project.highlights.map((pt, idx) => (
                      <Stack key={idx} direction="row" spacing={1} alignItems="flex-start">
                        <CheckCircleRoundedIcon sx={{ fontSize: 17, color: 'primary.main', mt: 0.3, flexShrink: 0 }} />
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                          {pt}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
                    {project.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{ bgcolor: (t) => t.palette.custom.subtleBg, border: '1px solid', borderColor: 'divider' }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Stack direction="row" spacing={1.2} flexWrap="wrap" useFlexGap>
                  {project.liveUrl && (
                    <Button
                      variant="contained"
                      component="a"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNewRoundedIcon sx={{ fontSize: '15px !important' }} />}
                    >
                      Live Demo
                    </Button>
                  )}
                  <Button
                    variant={project.liveUrl ? 'outlined' : 'contained'}
                    component="a"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<GitHubIcon fontSize="small" />}
                    endIcon={<OpenInNewRoundedIcon sx={{ fontSize: '15px !important' }} />}
                  >
                    GitHub
                  </Button>
                  <Button variant="text" onClick={() => setSelected(project)}>
                    Full Details
                  </Button>
                </Stack>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} maxWidth="sm" fullWidth>
        {selected && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700 }}>
              {selected.title}
              <IconButton onClick={() => setSelected(null)} size="small">
                <CloseRoundedIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <Typography variant="subtitle2" color="primary" sx={{ mb: 1 }}>
                {selected.subtitle}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2 }}>
                {selected.summary}
              </Typography>
              <Stack spacing={1.2} sx={{ mb: 2 }}>
                {selected.highlights.map((pt, i) => (
                  <Stack key={i} direction="row" spacing={1} alignItems="flex-start">
                    <CheckCircleRoundedIcon sx={{ fontSize: 18, color: 'primary.main', mt: 0.25 }} />
                    <Typography variant="body2" sx={{ color: 'text.primary' }}>
                      {pt}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {selected.tags.map((t) => (
                  <Chip key={t} label={t} size="small" color="primary" variant="outlined" />
                ))}
              </Stack>
            </DialogContent>
            <DialogActions>
              {selected.liveUrl && (
                <Button
                  component="a"
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                  variant="contained"
                >
                  Live Demo
                </Button>
              )}
              <Button
                component="a"
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GitHubIcon />}
                variant={selected.liveUrl ? 'outlined' : 'contained'}
              >
                GitHub Repo
              </Button>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
