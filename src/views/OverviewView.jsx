import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Stack,
  Chip,
  Divider,
} from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import FolderSpecialRoundedIcon from '@mui/icons-material/FolderSpecialRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import {
  PROFILE,
  STATS,
  PROJECTS,
  INTERNSHIPS,
  EDUCATION,
  SKILL_GROUPS,
} from '../data/portfolioData';

const STAT_ICONS = [
  WorkRoundedIcon,
  FolderSpecialRoundedIcon,
  WorkspacePremiumRoundedIcon,
  SchoolRoundedIcon,
];

export default function OverviewView({ onNavigate }) {
  return (
    <Stack spacing={3}>
      {/* Clean Hero Welcome Card */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 3.5,
          background: (t) => t.palette.custom.bannerGradient,
          color: '#FFFFFF',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            right: -60,
            top: -60,
            width: 240,
            height: 240,
            borderRadius: '50%',
            bgcolor: 'rgba(255, 255, 255, 0.08)',
          }}
        />
        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 680 }}>
          <Chip
            label="B.Tech CSE • Class of 2027"
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.16)',
              color: '#FFFFFF',
              mb: 1.8,
              fontSize: '0.74rem',
            }}
          />
          <Typography
            variant="h3"
            sx={{ fontSize: { xs: '1.75rem', sm: '2.25rem' }, mb: 1.2, lineHeight: 1.18, color: '#FFFFFF' }}
          >
            {PROFILE.fullName}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'rgba(241, 245, 249, 0.88)', lineHeight: 1.7, mb: 3 }}
          >
            {PROFILE.summary}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="contained"
              onClick={() => onNavigate('projects')}
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                bgcolor: '#FFFFFF',
                color: '#0F172A',
                '&:hover': { bgcolor: '#E2E8F0' },
              }}
            >
              Explore Projects
            </Button>
            <Button
              variant="outlined"
              onClick={() => onNavigate('contact')}
              sx={{
                color: '#FFFFFF',
                borderColor: 'rgba(255,255,255,0.4)',
                '&:hover': { borderColor: '#FFFFFF', bgcolor: 'rgba(255,255,255,0.1)' },
              }}
            >
              Get in Touch
            </Button>
          </Stack>
        </Box>
      </Paper>

      {/* KPI Metrics Strip */}
      <Grid container spacing={2.2}>
        {STATS.map((stat, idx) => {
          const Icon = STAT_ICONS[idx] || WorkRoundedIcon;
          return (
            <Grid item xs={6} lg={3} key={stat.label}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.8,
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    bgcolor: (t) => t.palette.custom.accentSoft,
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon fontSize="small" />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.1, color: 'text.primary' }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Featured Projects Quick Grid */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3 },
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2.2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Featured Projects
          </Typography>
          <Button size="small" onClick={() => onNavigate('projects')} endIcon={<ArrowForwardRoundedIcon />}>
            See all
          </Button>
        </Stack>
        <Grid container spacing={2.2}>
          {PROJECTS.map((project) => (
            <Grid item xs={12} md={6} key={project.id}>
              <Box
                sx={{
                  p: 2.4,
                  height: '100%',
                  borderRadius: 2.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: (t) => t.palette.custom.subtleBg,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Chip
                    label={project.category}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ mb: 1.2 }}
                  />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.8 }}>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65, mb: 2 }}>
                    {project.summary}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between" flexWrap="wrap" useFlexGap>
                  <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap>
                    {project.tags.slice(0, 2).map((t) => (
                      <Chip key={t} label={t} size="small" />
                    ))}
                  </Stack>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    {project.liveUrl && (
                      <Button
                        size="small"
                        variant="contained"
                        component="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        endIcon={<OpenInNewRoundedIcon sx={{ fontSize: '14px !important' }} />}
                      >
                        Live
                      </Button>
                    )}
                    <Button
                      size="small"
                      component="a"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<GitHubIcon fontSize="small" />}
                      endIcon={<OpenInNewRoundedIcon sx={{ fontSize: '14px !important' }} />}
                    >
                      Code
                    </Button>
                  </Stack>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Recent Experience & Core Stack Row */}
      <Grid container spacing={2.2}>
        <Grid item xs={12} lg={7}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
              height: '100%',
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Recent Highlights
              </Typography>
              <Button size="small" onClick={() => onNavigate('experience')}>
                View timeline
              </Button>
            </Stack>
            <Stack spacing={2} divider={<Divider />}>
              <Box>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>
                  {INTERNSHIPS[0].period} &bull; {INTERNSHIPS[0].org}
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 0.2 }}>
                  {INTERNSHIPS[0].title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.3 }}>
                  {INTERNSHIPS[0].points[0]}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>
                  {EDUCATION[0].period} &bull; {EDUCATION[0].location}
                </Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 0.2 }}>
                  {EDUCATION[0].title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.3 }}>
                  {EDUCATION[0].org}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
              height: '100%',
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Core Stack
              </Typography>
              <Button size="small" onClick={() => onNavigate('skills')}>
                All skills
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {SKILL_GROUPS.flatMap((g) => g.items).slice(0, 10).map((skill) => (
                <Chip
                  key={skill.name}
                  label={skill.name}
                  sx={{
                    bgcolor: (t) => t.palette.custom.subtleBg,
                    border: '1px solid',
                    borderColor: 'divider',
                    color: 'text.primary',
                  }}
                />
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
