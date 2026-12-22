import { createTheme } from '@mui/material/styles';

export function getAppTheme(mode = 'light') {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? '#2563EB' : '#60A5FA',
        dark: isLight ? '#1D4ED8' : '#3B82F6',
        light: isLight ? '#3B82F6' : '#93C5FD',
        contrastText: isLight ? '#FFFFFF' : '#0B1220',
      },
      secondary: {
        main: isLight ? '#0F766E' : '#2DD4BF',
      },
      background: {
        default: isLight ? '#F3F5F9' : '#0B1120',
        paper: isLight ? '#FFFFFF' : '#111827',
      },
      text: {
        primary: isLight ? '#0F172A' : '#F1F5F9',
        secondary: isLight ? '#475569' : '#94A3B8',
      },
      divider: isLight ? '#E2E8F0' : 'rgba(148, 163, 184, 0.16)',
      custom: {
        sidebarBg: isLight ? '#FFFFFF' : '#0F172A',
        subtleBg: isLight ? '#F8FAFC' : '#162033',
        accentSoft: isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(96, 165, 250, 0.14)',
        greenSoft: isLight ? 'rgba(16, 185, 129, 0.1)' : 'rgba(52, 211, 153, 0.14)',
        bannerGradient: isLight
          ? 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 62%, #2563EB 100%)'
          : 'linear-gradient(135deg, #0B1220 0%, #172554 62%, #1D4ED8 100%)',
      },
    },
    typography: {
      fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      h1: { fontWeight: 800, letterSpacing: '-0.025em' },
      h2: { fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, letterSpacing: '-0.015em' },
      h4: { fontWeight: 700, letterSpacing: '-0.01em' },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            boxShadow: 'none',
            textTransform: 'none',
            fontWeight: 600,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontWeight: 600 },
        },
      },
    },
  });
}
