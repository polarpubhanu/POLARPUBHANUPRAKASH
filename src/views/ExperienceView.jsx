import React from 'react';
import { Grid, Paper, Typography, Stack, Chip, Box } from '@mui/material';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import { INTERNSHIPS, EDUCATION } from '../data/portfolioData';

export default function ExperienceView() {
  return (
    <Grid container spacing={3}>
      {/* Internships Column */}
      <Grid item xs={12} lg={6}>
        <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 2 }}>
          <WorkRoundedIcon color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Virtual Internships
          </Typography>
        </Stack>

        <Stack spacing={2.2}>
          {INTERNSHIPS.map((item) => (
            <Paper
              key={item.title}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1} sx={{ mb: 1 }}>
                <Chip
                  label={item.period}
                  size="small"
                  sx={{ bgcolor: (t) => t.palette.custom.accentSoft, color: 'primary.main' }}
                />
                <Chip label={item.location} size="small" variant="outlined" />
              </Stack>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.4 }}>
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 1.5 }}>
                {item.org}
              </Typography>
              <Box component="ul" sx={{ pl: 2.2, m: 0, color: 'text.secondary' }}>
                {item.points.map((pt, i) => (
                  <Typography key={i} component="li" variant="body2" sx={{ lineHeight: 1.7, mb: 0.6 }}>
                    {pt}
                  </Typography>
                ))}
              </Box>
            </Paper>
          ))}
        </Stack>
      </Grid>

      {/* Education Column */}
      <Grid item xs={12} lg={6}>
        <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 2 }}>
          <SchoolRoundedIcon color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Education
          </Typography>
        </Stack>

        <Stack spacing={2.2}>
          {EDUCATION.map((item) => (
            <Paper
              key={item.title}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1} sx={{ mb: 1 }}>
                <Chip
                  label={item.period}
                  size="small"
                  sx={{ bgcolor: (t) => t.palette.custom.greenSoft, color: 'secondary.main' }}
                />
                <Chip label={item.location} size="small" variant="outlined" />
              </Stack>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.4 }}>
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 1.2 }}>
                {item.org}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {item.description}
              </Typography>
            </Paper>
          ))}
        </Stack>
      </Grid>
    </Grid>
  );
}
