import React, { useState } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
  IconButton,
  Tooltip,
  Box,
  Snackbar,
  Alert,
} from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { PROFILE } from '../data/portfolioData';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export default function ContactView() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setSnackbar({ open: true, message: `${label} copied!`, severity: 'success' });
    } catch {
      try {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        setSnackbar({ open: true, message: `${label} copied!`, severity: 'success' });
      } catch {
        setSnackbar({ open: true, message: `Could not copy ${label}.`, severity: 'error' });
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please write a short message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const subject = encodeURIComponent(form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Bhanu Prakash,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSnackbar({ open: true, message: 'Opening your email app with the message pre-filled!', severity: 'success' });
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <Grid container spacing={3}>
        {/* Message Form */}
        <Grid item xs={12} lg={7}>
          <Paper
            elevation={0}
            sx={{ p: { xs: 3, sm: 4 }, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.6 }}>
              Send a message
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Reach out for internships, graduate roles, or technical collaborations.
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2.2}>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <TextField
                    fullWidth
                    required
                    label="Your Name"
                    value={form.name}
                    onChange={handleChange('name')}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                  />
                  <TextField
                    fullWidth
                    required
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                  />
                </Box>
                <TextField fullWidth label="Subject" value={form.subject} onChange={handleChange('subject')} />
                <TextField
                  fullWidth
                  required
                  label="Message"
                  multiline
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  error={Boolean(errors.message)}
                  helperText={errors.message}
                />
                <Button type="submit" variant="contained" size="large" endIcon={<SendRoundedIcon />} sx={{ py: 1.3 }}>
                  Send Message
                </Button>
              </Stack>
            </Box>
          </Paper>
        </Grid>

        {/* Direct Contact Details */}
        <Grid item xs={12} lg={5}>
          <Stack spacing={2.2}>
            <Paper
              elevation={0}
              sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <PhoneRoundedIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {PROFILE.phone}
                    </Typography>
                  </Box>
                </Stack>
                <Tooltip title="Copy phone">
                  <IconButton size="small" onClick={() => handleCopy(PROFILE.phone, 'Phone number')}>
                    <ContentCopyRoundedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Paper>

            <Paper
              elevation={0}
              sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
                  <EmailRoundedIcon color="primary" />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: { xs: '0.78rem', sm: '0.86rem' }, overflowWrap: 'anywhere' }}>
                      {PROFILE.email}
                    </Typography>
                  </Box>
                </Stack>
                <Tooltip title="Copy email">
                  <IconButton size="small" onClick={() => handleCopy(PROFILE.email, 'Email address')}>
                    <ContentCopyRoundedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Paper>

            <Paper
              elevation={0}
              sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <LocationOnRoundedIcon color="primary" />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Location
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {PROFILE.location}
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            <Paper
              elevation={0}
              sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                Quick Links
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Button variant="outlined" size="small" component="a" href={PROFILE.github} target="_blank" rel="noopener noreferrer" startIcon={<GitHubIcon />}>
                  GitHub
                </Button>
                <Button variant="outlined" size="small" component="a" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" startIcon={<LinkedInIcon />}>
                  LinkedIn
                </Button>
                <Button variant="outlined" size="small" component="a" href={PROFILE.whatsappHref} target="_blank" rel="noopener noreferrer" startIcon={<WhatsAppIcon />}>
                  WhatsApp
                </Button>
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
