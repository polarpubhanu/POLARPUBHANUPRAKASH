import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Stack,
  Tooltip,
  Avatar,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import WorkHistoryRoundedIcon from '@mui/icons-material/WorkHistoryRounded';
import FolderSpecialRoundedIcon from '@mui/icons-material/FolderSpecialRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import MailRoundedIcon from '@mui/icons-material/MailRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import profileImg from '../assets/profile.jpg';
import { PROFILE } from '../data/portfolioData';

export const NAV_VIEWS = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', icon: DashboardRoundedIcon },
  { id: 'experience', label: 'Experience & Edu', shortLabel: 'Experience', icon: WorkHistoryRoundedIcon },
  { id: 'projects', label: 'Projects', shortLabel: 'Projects', icon: FolderSpecialRoundedIcon },
  { id: 'skills', label: 'Skills & Certs', shortLabel: 'Skills', icon: WorkspacePremiumRoundedIcon },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', icon: MailRoundedIcon },
];

export const QUICK_SOCIALS = [
  { label: 'GitHub', href: PROFILE.github, icon: <GitHubIcon fontSize="small" />, external: true },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: <LinkedInIcon fontSize="small" />, external: true },
  { label: 'WhatsApp', href: PROFILE.whatsappHref, icon: <WhatsAppIcon fontSize="small" />, external: true },
  { label: 'Email', href: PROFILE.emailHref, icon: <EmailRoundedIcon fontSize="small" />, external: false },
  { label: 'Call', href: PROFILE.phoneHref, icon: <PhoneRoundedIcon fontSize="small" />, external: false },
];

export default function Navbar({
  activeView,
  onSelectView,
  onGoHome,
  mode,
  onToggleMode,
  mobileOpen,
  onOpenMobile,
  onCloseMobile,
}) {
  const isLight = mode === 'light';

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 110,
          bgcolor: isLight ? 'rgba(255, 255, 255, 0.86)' : 'rgba(15, 23, 42, 0.86)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            spacing={2}
            sx={{ height: 68 }}
          >
            {/* Left: Clickable Brand / Avatar (returns to cover page) */}
            <Tooltip title="Back to front page" arrow>
              <Stack
                direction="row"
                spacing={1.2}
                alignItems="center"
                role="button"
                tabIndex={0}
                onClick={onGoHome}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onGoHome();
                  }
                }}
                sx={{
                  cursor: 'pointer',
                  borderRadius: 2.2,
                  px: 0.8,
                  py: 0.5,
                  ml: -0.8,
                  flexShrink: 0,
                  transition: 'background-color 0.2s ease',
                  '&:hover': {
                    bgcolor: (t) => t.palette.custom.subtleBg,
                  },
                }}
              >
                <Box sx={{ position: 'relative', flexShrink: 0 }}>
                  <Avatar
                    src={profileImg}
                    alt={PROFILE.fullName}
                    sx={{
                      width: 38,
                      height: 38,
                      border: '2px solid',
                      borderColor: 'primary.main',
                      bgcolor: '#FFFFFF',
                      '& img': { objectPosition: 'center top' },
                    }}
                  />
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      right: 0,
                      bottom: 0,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      bgcolor: '#10B981',
                      border: '2px solid',
                      borderColor: isLight ? '#FFFFFF' : '#0F172A',
                      animation: 'pulseDot 2s infinite',
                    }}
                  />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.15, whiteSpace: 'nowrap' }}
                  >
                    {PROFILE.shortName}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      display: { xs: 'none', sm: 'block' },
                      lineHeight: 1.15,
                      fontSize: '0.7rem',
                    }}
                  >
                    B.Tech CSE &bull; 2023–2027
                  </Typography>
                </Box>
              </Stack>
            </Tooltip>

            {/* Center: Desktop Navigation Pills */}
            <Stack
              component="nav"
              aria-label="Portfolio navigation"
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{
                display: { xs: 'none', md: 'flex' },
                p: 0.5,
                borderRadius: 99,
                bgcolor: (t) => t.palette.custom.subtleBg,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              {NAV_VIEWS.map((view) => {
                const isActive = activeView === view.id;
                return (
                  <Button
                    key={view.id}
                    size="small"
                    onClick={() => onSelectView(view.id)}
                    aria-current={isActive ? 'page' : undefined}
                    sx={{
                      px: { md: 1.5, lg: 1.9 },
                      py: 0.72,
                      borderRadius: 99,
                      whiteSpace: 'nowrap',
                      fontSize: '0.84rem',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      bgcolor: isActive
                        ? isLight
                          ? '#FFFFFF'
                          : 'rgba(96, 165, 250, 0.16)'
                        : 'transparent',
                      boxShadow: isActive && isLight ? '0 1px 4px rgba(15, 23, 42, 0.08)' : 'none',
                      transition: 'all 0.18s ease',
                      '&:hover': {
                        color: isActive ? 'primary.main' : 'text.primary',
                        bgcolor: isActive
                          ? isLight
                            ? '#FFFFFF'
                            : 'rgba(96, 165, 250, 0.2)'
                          : isLight
                            ? 'rgba(15, 23, 42, 0.04)'
                            : 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    <Box component="span" sx={{ display: { md: 'inline', lg: 'none' } }}>
                      {view.shortLabel}
                    </Box>
                    <Box component="span" sx={{ display: { md: 'none', lg: 'inline' } }}>
                      {view.label}
                    </Box>
                  </Button>
                );
              })}
            </Stack>

            {/* Right: Resume + Theme Toggle + Mobile Menu */}
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
              <Button
                variant="contained"
                size="small"
                component="a"
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                startIcon={<DownloadRoundedIcon sx={{ fontSize: '17px !important' }} />}
                sx={{
                  px: { xs: 1.4, sm: 1.8 },
                  py: 0.78,
                  borderRadius: 99,
                  whiteSpace: 'nowrap',
                  fontSize: '0.82rem',
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  Resume
                </Box>
                <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                  CV
                </Box>
              </Button>

              <Tooltip title={isLight ? 'Dark mode' : 'Light mode'}>
                <IconButton
                  onClick={onToggleMode}
                  size="small"
                  aria-label="Toggle color theme"
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    color: 'text.primary',
                    width: 36,
                    height: 36,
                  }}
                >
                  {isLight ? (
                    <DarkModeRoundedIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <LightModeRoundedIcon sx={{ fontSize: 18 }} />
                  )}
                </IconButton>
              </Tooltip>

              <IconButton
                onClick={onOpenMobile}
                aria-label="Open navigation menu"
                sx={{
                  display: { xs: 'inline-flex', md: 'none' },
                  border: '1px solid',
                  borderColor: 'divider',
                  color: 'text.primary',
                  width: 36,
                  height: 36,
                }}
              >
                <MenuRoundedIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Mobile Drawer Navigation */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: (t) => t.palette.custom.sidebarBg,
            display: 'flex',
            flexDirection: 'column',
          },
        }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        <Box sx={{ p: 2.5, pb: 2 }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
            <Stack
              direction="row"
              spacing={1.4}
              alignItems="center"
              onClick={() => {
                onGoHome();
                onCloseMobile();
              }}
              sx={{ cursor: 'pointer' }}
            >
              <Avatar
                src={profileImg}
                alt={PROFILE.fullName}
                sx={{
                  width: 46,
                  height: 46,
                  border: '2px solid',
                  borderColor: 'primary.main',
                  bgcolor: '#FFFFFF',
                  '& img': { objectPosition: 'center top' },
                }}
              />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
                  {PROFILE.shortName}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  B.Tech CSE &bull; 2023–2027
                </Typography>
              </Box>
            </Stack>

            <IconButton onClick={onCloseMobile} size="small" aria-label="Close navigation menu">
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              mt: 2,
              px: 1.4,
              py: 0.65,
              borderRadius: 2,
              bgcolor: (t) => t.palette.custom.greenSoft,
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: '#10B981',
                flexShrink: 0,
                animation: 'pulseDot 2s infinite',
              }}
            />
            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.73rem' }}>
              {PROFILE.availability}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 1.2, color: 'text.secondary' }}>
            <LocationOnRoundedIcon sx={{ fontSize: 15 }} />
            <Typography variant="caption" sx={{ fontWeight: 500 }}>
              {PROFILE.location}
            </Typography>
          </Stack>
        </Box>

        <Divider />

        <List sx={{ px: 1.6, py: 2, flexGrow: 1 }}>
          {NAV_VIEWS.map((view) => {
            const Icon = view.icon;
            const isActive = activeView === view.id;
            return (
              <ListItemButton
                key={view.id}
                selected={isActive}
                onClick={() => {
                  onSelectView(view.id);
                  onCloseMobile();
                }}
                sx={{
                  borderRadius: 2.2,
                  mb: 0.6,
                  px: 1.5,
                  py: 1.1,
                  color: isActive ? 'primary.main' : 'text.secondary',
                  '&.Mui-selected': {
                    bgcolor: (t) => t.palette.custom.accentSoft,
                    '&:hover': { bgcolor: (t) => t.palette.custom.accentSoft },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36, color: isActive ? 'primary.main' : 'text.secondary' }}>
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={view.label}
                  primaryTypographyProps={{
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 700 : 500,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Divider />

        <Box sx={{ p: 2.2 }}>
          <Button
            fullWidth
            variant="contained"
            component="a"
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            startIcon={<DownloadRoundedIcon fontSize="small" />}
            sx={{ mb: 1.6, py: 1.05 }}
          >
            Download Resume
          </Button>
          <Stack direction="row" spacing={0.4} justifyContent="center">
            {QUICK_SOCIALS.map((s) => (
              <Tooltip key={s.label} title={s.label}>
                <IconButton
                  component="a"
                  href={s.href}
                  target={s.external ? '_blank' : undefined}
                  rel={s.external ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  size="small"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                >
                  {s.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Stack>
        </Box>
      </Drawer>
    </>
  );
}
