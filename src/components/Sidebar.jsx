import React from 'react';
import {
  Box,
  Drawer,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  IconButton,
  Stack,
  Divider,
  Tooltip,
  Avatar,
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
import profileImg from '../assets/profile.jpg';
import { PROFILE } from '../data/portfolioData';

export const SIDEBAR_WIDTH = 280;

export const NAV_VIEWS = [
  { id: 'overview', label: 'Overview', icon: DashboardRoundedIcon },
  { id: 'experience', label: 'Experience & Edu', icon: WorkHistoryRoundedIcon },
  { id: 'projects', label: 'Projects', icon: FolderSpecialRoundedIcon },
  { id: 'skills', label: 'Skills & Certs', icon: WorkspacePremiumRoundedIcon },
  { id: 'contact', label: 'Contact', icon: MailRoundedIcon },
];

const QUICK_SOCIALS = [
  { label: 'GitHub', href: PROFILE.github, icon: <GitHubIcon fontSize="small" />, external: true },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: <LinkedInIcon fontSize="small" />, external: true },
  { label: 'WhatsApp', href: PROFILE.whatsappHref, icon: <WhatsAppIcon fontSize="small" />, external: true },
  { label: 'Email', href: PROFILE.emailHref, icon: <EmailRoundedIcon fontSize="small" />, external: false },
  { label: 'Call', href: PROFILE.phoneHref, icon: <PhoneRoundedIcon fontSize="small" />, external: false },
];

function SidebarContent({ activeView, onSelectView, mode, onToggleMode }) {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: (t) => t.palette.custom.sidebarBg,
        borderRight: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Profile Identity Header */}
      <Box sx={{ p: 3, pb: 2.5 }}>
        <Stack direction="row" spacing={1.6} alignItems="center" sx={{ mb: 1.8 }}>
          <Avatar
            src={profileImg}
            alt={PROFILE.fullName}
            sx={{
              width: 58,
              height: 58,
              border: '2px solid',
              borderColor: 'primary.main',
              bgcolor: '#F8FAFC',
              '& img': { objectPosition: 'center top' },
            }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2, mb: 0.3 }}
            >
              {PROFILE.shortName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.3 }}>
              B.Tech CSE &bull; 2023–2027
            </Typography>
          </Box>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            px: 1.4,
            py: 0.65,
            borderRadius: 2,
            bgcolor: (t) => t.palette.custom.greenSoft,
            mb: 1.2,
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
            Open to Jobs
          </Typography>
        </Stack>

        <Stack direction="row" spacing={0.6} alignItems="center" sx={{ color: 'text.secondary' }}>
          <LocationOnRoundedIcon sx={{ fontSize: 15 }} />
          <Typography variant="caption" sx={{ fontWeight: 500 }}>
            {PROFILE.location}
          </Typography>
        </Stack>
      </Box>

      <Divider />

      {/* Vertical Navigation Menu */}
      <Box sx={{ px: 1.8, py: 2, flexGrow: 1, overflowY: 'auto' }}>
        <Typography
          variant="overline"
          sx={{
            px: 1.5,
            mb: 1,
            display: 'block',
            color: 'text.secondary',
            fontWeight: 700,
            fontSize: '0.68rem',
            letterSpacing: '0.1em',
          }}
        >
          Workspace
        </Typography>
        <List disablePadding>
          {NAV_VIEWS.map((view) => {
            const Icon = view.icon;
            const isActive = activeView === view.id;
            return (
              <ListItemButton
                key={view.id}
                onClick={() => onSelectView(view.id)}
                selected={isActive}
                sx={{
                  borderRadius: 2.2,
                  mb: 0.6,
                  px: 1.5,
                  py: 1.15,
                  color: isActive ? 'primary.main' : 'text.secondary',
                  bgcolor: isActive ? (t) => t.palette.custom.accentSoft : 'transparent',
                  '&.Mui-selected': {
                    bgcolor: (t) => t.palette.custom.accentSoft,
                    '&:hover': { bgcolor: (t) => t.palette.custom.accentSoft },
                  },
                  '&:hover': {
                    bgcolor: (t) => t.palette.custom.subtleBg,
                    color: 'text.primary',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: isActive ? 'primary.main' : 'text.secondary',
                  }}
                >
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
      </Box>

      <Divider />

      {/* Bottom Controls */}
      <Box sx={{ p: 2.2 }}>
        <Button
          fullWidth
          variant="contained"
          component="a"
          href={PROFILE.resumeUrl}
          download={PROFILE.resumeFileName}
          startIcon={<DownloadRoundedIcon fontSize="small" />}
          sx={{ mb: 1.8, py: 1.05 }}
        >
          Download Resume
        </Button>

        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={0.2}>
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

          <Tooltip title={mode === 'light' ? 'Dark mode' : 'Light mode'}>
            <IconButton
              onClick={onToggleMode}
              size="small"
              aria-label="Toggle color theme"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                color: 'text.primary',
                width: 32,
                height: 32,
              }}
            >
              {mode === 'light' ? (
                <DarkModeRoundedIcon sx={{ fontSize: 17 }} />
              ) : (
                <LightModeRoundedIcon sx={{ fontSize: 17 }} />
              )}
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>
    </Box>
  );
}

export default function Sidebar({ activeView, onSelectView, mode, onToggleMode, mobileOpen, onCloseMobile }) {
  return (
    <Box component="nav" sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }} aria-label="Portfolio navigation">
      {/* Mobile temporary drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ sx: { width: SIDEBAR_WIDTH, border: 'none' } }}
        sx={{ display: { xs: 'block', md: 'none' } }}
      >
        <SidebarContent
          activeView={activeView}
          onSelectView={(id) => {
            onSelectView(id);
            onCloseMobile();
          }}
          mode={mode}
          onToggleMode={onToggleMode}
        />
      </Drawer>

      {/* Desktop persistent sidebar */}
      <Drawer
        variant="permanent"
        open
        PaperProps={{
          sx: {
            width: SIDEBAR_WIDTH,
            border: 'none',
            boxSizing: 'border-box',
          },
        }}
        sx={{ display: { xs: 'none', md: 'block' } }}
      >
        <SidebarContent
          activeView={activeView}
          onSelectView={onSelectView}
          mode={mode}
          onToggleMode={onToggleMode}
        />
      </Drawer>
    </Box>
  );
}
