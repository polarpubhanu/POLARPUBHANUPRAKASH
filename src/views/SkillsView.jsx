import React, { useState } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Stack,
  Chip,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { SKILL_GROUPS, SOFT_SKILLS, CERTIFICATIONS } from '../data/portfolioData';

export default function SkillsView() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <>
      <Stack spacing={3}>
        {/* Technical Skills Groups */}
        <Grid container spacing={2.5}>
          {SKILL_GROUPS.map((group) => (
            <Grid item xs={12} md={4} key={group.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {group.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  {group.subtitle}
                </Typography>
                <Stack spacing={1.2}>
                  {group.items.map((item) => (
                    <Box
                      key={item.name}
                      sx={{
                        px: 1.6,
                        py: 1.1,
                        borderRadius: 2,
                        bgcolor: (t) => t.palette.custom.subtleBg,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 0.2,
                      }}
                    >
                      <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.3 }}>
                        {item.note}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Soft Skills */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 1.5,
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Soft Skills
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {SOFT_SKILLS.map((skill) => (
              <Chip
                key={skill}
                icon={<CheckCircleRoundedIcon sx={{ fontSize: '16px !important' }} />}
                label={skill}
                color="primary"
                variant="outlined"
              />
            ))}
          </Stack>
        </Paper>

        {/* Certifications with stored image previews & lightbox */}
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            Certifications ({CERTIFICATIONS.length})
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
            Click any certificate preview to view the full-resolution credential.
          </Typography>
          <Grid container spacing={2.5}>
            {CERTIFICATIONS.map((cert) => (
              <Grid item xs={12} sm={6} lg={4} key={cert.title}>
                <Paper
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.22s ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: '0 14px 30px rgba(15, 23, 42, 0.08)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {/* Clickable Certificate Screenshot Thumbnail */}
                  <Box
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedCert(cert)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCert(cert);
                      }
                    }}
                    sx={{
                      position: 'relative',
                      cursor: 'pointer',
                      bgcolor: '#F8FAFC',
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      overflow: 'hidden',
                      aspectRatio: '16 / 11',
                      '&:hover .cert-overlay': { opacity: 1 },
                    }}
                  >
                    <Box
                      component="img"
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block',
                        p: 0.75,
                        bgcolor: '#FFFFFF',
                      }}
                    />
                    <Box
                      className="cert-overlay"
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        bgcolor: 'rgba(15, 23, 42, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 0.8,
                        color: '#FFFFFF',
                        opacity: 0,
                        transition: 'opacity 0.2s ease',
                      }}
                    >
                      <ZoomInRoundedIcon fontSize="small" />
                      <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>
                        Preview Certificate
                      </Typography>
                    </Box>
                  </Box>

                  {/* Card Details */}
                  <Box sx={{ p: 2.2, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1} sx={{ mb: 1.2 }}>
                        <Chip label={cert.tag} size="small" color="primary" variant="outlined" />
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          {cert.date}
                        </Typography>
                      </Stack>

                      <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.4, mb: 0.6 }}>
                        {cert.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block', mb: 0.5 }}>
                        {cert.issuer}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                        {cert.credentialNote}
                      </Typography>
                    </Box>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => setSelectedCert(cert)}
                        startIcon={<ZoomInRoundedIcon fontSize="small" />}
                      >
                        View
                      </Button>
                      {cert.verifyUrl && (
                        <Button
                          size="small"
                          variant="outlined"
                          component="a"
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          startIcon={<VerifiedRoundedIcon fontSize="small" />}
                          endIcon={<OpenInNewRoundedIcon sx={{ fontSize: '14px !important' }} />}
                        >
                          Verify
                        </Button>
                      )}
                    </Stack>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Stack>

      {/* Full-Size Certificate Lightbox Dialog */}
      <Dialog
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        {selectedCert && (
          <>
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 2,
                fontWeight: 700,
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                  {selectedCert.title}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                  {selectedCert.issuer} &bull; {selectedCert.date} &bull; {selectedCert.credentialNote}
                </Typography>
              </Box>
              <IconButton onClick={() => setSelectedCert(null)} size="small" aria-label="Close certificate preview">
                <CloseRoundedIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ bgcolor: '#F8FAFC', p: { xs: 1, sm: 2 }, textAlign: 'center' }}>
              <Box
                component="img"
                src={selectedCert.image}
                alt={`${selectedCert.title} full certificate`}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '72vh',
                  width: 'auto',
                  height: 'auto',
                  borderRadius: 1.5,
                  boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)',
                  bgcolor: '#FFFFFF',
                }}
              />
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 1.8 }}>
              {selectedCert.verifyUrl && (
                <Button
                  variant="contained"
                  component="a"
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<VerifiedRoundedIcon />}
                  endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                >
                  Verify on Coursera
                </Button>
              )}
              <Button onClick={() => setSelectedCert(null)} variant="outlined">
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
