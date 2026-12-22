import React from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  IconButton,
  Tooltip,
  Avatar,
} from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import profileImg from '../assets/profile.jpg';
import { PROFILE } from '../data/portfolioData';

export default function CoverView({ onEnter, mode, onToggleMode }) {
  const isLight = mode === 'light';

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        px: 3,
        py: 5,
        overflow: 'hidden',
        bgcolor: 'background.default',
        background: isLight
          ? 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37, 99, 235, 0.12) 0%, rgba(243, 245, 249, 0) 65%), radial-gradient(ellipse 60% 50% at 85% 95%, rgba(15, 118, 110, 0.08) 0%, rgba(243, 245, 249, 0) 60%), #F3F5F9'
          : 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59, 130, 246, 0.18) 0%, rgba(11, 17, 32, 0) 65%), radial-gradient(ellipse 60% 50% at 85% 95%, rgba(45, 212, 191, 0.10) 0%, rgba(11, 17, 32, 0) 60%), #0B1120',
      }}
    >
      {/* Subtle decorative rings */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 420, sm: 680 },
          height: { xs: 420, sm: 680 },
          borderRadius: '50%',
          border: '1px solid',
          borderColor: isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(96, 165, 250, 0.08)',
          pointerEvents: 'none',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          width: { xs: 560, sm: 920 },
          height: { xs: 560, sm: 920 },
          borderRadius: '50%',
          border: '1px solid',
          borderColor: isLight ? 'rgba(15, 23, 42, 0.04)' : 'rgba(148, 163, 184, 0.05)',
          pointerEvents: 'none',
        }}
      />

      {/* Minimal theme toggle in top-right corner */}
      <Tooltip title={isLight ? 'Dark mode' : 'Light mode'}>
        <IconButton
          onClick={onToggleMode}
          aria-label="Toggle color theme"
          sx={{
            position: 'absolute',
            top: { xs: 18, sm: 24 },
            right: { xs: 18, sm: 24 },
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: isLight ? 'rgba(255, 255, 255, 0.75)' : 'rgba(17, 24, 39, 0.65)',
            backdropFilter: 'blur(10px)',
            color: 'text.primary',
            width: 40,
            height: 40,
            zIndex: 2,
          }}
        >
          {isLight ? (
            <DarkModeRoundedIcon sx={{ fontSize: 19 }} />
          ) : (
            <LightModeRoundedIcon sx={{ fontSize: 19 }} />
          )}
        </IconButton>
      </Tooltip>

      {/* Main Centered Photo + Name Cover */}
      <Stack
        spacing={3}
        alignItems="center"
        sx={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: 620,
          animation: 'coverFadeIn 0.65s ease-out both',
        }}
      >
        {/* Subtle availability status pill */}
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            px: 1.8,
            py: 0.7,
            borderRadius: 99,
            bgcolor: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(17, 24, 39, 0.75)',
            border: '1px solid',
            borderColor: 'divider',
            backdropFilter: 'blur(8px)',
            boxShadow: isLight
              ? '0 2px 12px rgba(15, 23, 42, 0.05)'
              : '0 2px 16px rgba(0, 0, 0, 0.35)',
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
          <Typography
            variant="caption"
            sx={{ fontWeight: 600, color: 'text.primary', letterSpacing: '0.02em', fontSize: '0.78rem' }}
          >
            {PROFILE.availability}
          </Typography>
        </Stack>

        {/* Clickable Photo + Name Area */}
        <Box
          component="button"
          type="button"
          onClick={onEnter}
          aria-label={`Open ${PROFILE.fullName} portfolio`}
          sx={{
            background: 'none',
            border: 'none',
            p: 0,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            color: 'inherit',
            font: 'inherit',
            outline: 'none',
            '&:focus-visible .cover-avatar-ring': {
              boxShadow: (t) => `0 0 0 4px ${t.palette.primary.main}`,
            },
            '&:hover .cover-avatar-ring': {
              transform: 'scale(1.035) translateY(-4px)',
              boxShadow: isLight
                ? '0 24px 48px rgba(37, 99, 235, 0.22)'
                : '0 24px 56px rgba(59, 130, 246, 0.28)',
            },
            '&:hover .cover-name': {
              color: 'primary.main',
            },
          }}
        >
          {/* Framed Portrait */}
          <Box
            className="cover-avatar-ring"
            sx={{
              p: '6px',
              borderRadius: '50%',
              background: isLight
                ? 'linear-gradient(135deg, #2563EB 0%, #0F766E 100%)'
                : 'linear-gradient(135deg, #60A5FA 0%, #2DD4BF 100%)',
              boxShadow: isLight
                ? '0 18px 40px rgba(37, 99, 235, 0.16)'
                : '0 18px 48px rgba(0, 0, 0, 0.5)',
              transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease',
              mb: 3.2,
            }}
          >
            <Box
              sx={{
                p: '4px',
                borderRadius: '50%',
                bgcolor: isLight ? '#FFFFFF' : '#0F172A',
              }}
            >
              <Avatar
                src={profileImg}
                alt={PROFILE.fullName}
                sx={{
                  width: { xs: 172, sm: 208, md: 224 },
                  height: { xs: 172, sm: 208, md: 224 },
                  bgcolor: '#FFFFFF',
                  '& img': { objectPosition: 'center top', objectFit: 'cover' },
                }}
              />
            </Box>
          </Box>

          {/* Name */}
          <Typography
            className="cover-name"
            variant="h1"
            sx={{
              fontSize: { xs: '2.1rem', sm: '3rem', md: '3.4rem' },
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.12,
              color: 'text.primary',
              transition: 'color 0.25s ease',
              mb: 1.2,
            }}
          >
            {PROFILE.fullName}
          </Typography>

          {/* Short Role Line */}
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '0.98rem', sm: '1.1rem' },
              color: 'text.secondary',
              fontWeight: 500,
              maxWidth: 480,
              lineHeight: 1.5,
            }}
          >
            B.Tech Computer Science Engineering &bull; Alliance University
          </Typography>

          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            sx={{ mt: 1, color: 'text.secondary' }}
          >
            <LocationOnRoundedIcon sx={{ fontSize: 16 }} />
            <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.84rem' }}>
              {PROFILE.location}
            </Typography>
          </Stack>
        </Box>

        {/* Primary Enter Portfolio Button */}
        <Button
          variant="contained"
          size="large"
          onClick={onEnter}
          endIcon={<ArrowForwardRoundedIcon />}
          sx={{
            mt: 1,
            px: 3.6,
            py: 1.35,
            borderRadius: 99,
            fontSize: '0.98rem',
            fontWeight: 700,
            boxShadow: isLight
              ? '0 10px 24px rgba(37, 99, 235, 0.28)'
              : '0 10px 28px rgba(59, 130, 246, 0.25)',
            transition: 'transform 0.22s ease, box-shadow 0.22s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: isLight
                ? '0 14px 30px rgba(37, 99, 235, 0.36)'
                : '0 14px 34px rgba(59, 130, 246, 0.35)',
            },
          }}
        >
          Enter Portfolio
        </Button>
      </Stack>
    </Box>
  );
}
