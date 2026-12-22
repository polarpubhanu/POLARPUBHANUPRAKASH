import React, { useMemo, useState, useEffect } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  IconButton,
  Stack,
  Container,
  Tooltip,
} from '@mui/material';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import { getAppTheme } from './theme/theme';
import Navbar, { NAV_VIEWS, QUICK_SOCIALS } from './components/Navbar';
import CoverView from './views/CoverView';
import OverviewView from './views/OverviewView';
import ExperienceView from './views/ExperienceView';
import ProjectsView from './views/ProjectsView';
import SkillsView from './views/SkillsView';
import ContactView from './views/ContactView';
import { PROFILE } from './data/portfolioData';

const VALID_VIEWS = NAV_VIEWS.map((v) => v.id);

const VIEW_TITLES = {
  overview: { title: 'Overview', subtitle: 'Summary of background, skills, and featured work.' },
  experience: { title: 'Experience & Education', subtitle: 'Virtual internships and academic journey.' },
  projects: { title: 'Projects', subtitle: 'Academic & software projects with GitHub source links.' },
  skills: { title: 'Skills & Certifications', subtitle: 'Technical stack, soft skills, and verified credentials.' },
  contact: { title: 'Contact', subtitle: 'Reach out directly or send a message.' },
};

function getInitialRoute() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_VIEWS.includes(hash)) {
    return { showCover: false, view: hash };
  }
  return { showCover: true, view: 'overview' };
}

export default function App() {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme-mode') || 'light';
    } catch {
      return 'light';
    }
  });
  const [route, setRoute] = useState(getInitialRoute);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { showCover, view: activeView } = route;

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-theme-mode', mode);
    } catch {
      // ignore
    }
  }, [mode]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_VIEWS.includes(hash)) {
        setRoute({ showCover: false, view: hash });
      } else {
        setRoute((prev) => ({ showCover: true, view: prev.view }));
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const handleEnterPortfolio = () => {
    setRoute({ showCover: false, view: 'overview' });
    window.history.pushState(null, '', '#overview');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGoHome = () => {
    setRoute((prev) => ({ showCover: true, view: prev.view }));
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectView = (viewId) => {
    setRoute({ showCover: false, view: viewId });
    window.history.replaceState(null, '', `#${viewId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMode = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  const theme = useMemo(() => getAppTheme(mode), [mode]);
  const meta = VIEW_TITLES[activeView] || VIEW_TITLES.overview;

  if (showCover) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <CoverView onEnter={handleEnterPortfolio} mode={mode} onToggleMode={toggleMode} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar
          activeView={activeView}
          onSelectView={handleSelectView}
          onGoHome={handleGoHome}
          mode={mode}
          onToggleMode={toggleMode}
          mobileOpen={mobileOpen}
          onOpenMobile={() => setMobileOpen(true)}
          onCloseMobile={() => setMobileOpen(false)}
        />

        {/* Main Workspace Canvas */}
        <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Container
            maxWidth="lg"
            sx={{
              py: { xs: 3, sm: 4 },
              px: { xs: 2, sm: 3, md: 4 },
              flexGrow: 1,
            }}
          >
            {/* Clean Section Heading */}
            {activeView !== 'overview' && (
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, color: 'text.primary', fontSize: { xs: '1.5rem', sm: '1.85rem' }, mb: 0.4 }}
                >
                  {meta.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {meta.subtitle}
                </Typography>
              </Box>
            )}

            {activeView === 'overview' && <OverviewView onNavigate={handleSelectView} />}
            {activeView === 'experience' && <ExperienceView />}
            {activeView === 'projects' && <ProjectsView />}
            {activeView === 'skills' && <SkillsView />}
            {activeView === 'contact' && <ContactView />}
          </Container>

          {/* Compact Footer with Status, Location & Quick Socials */}
          <Box
            component="footer"
            sx={{
              borderTop: '1px solid',
              borderColor: 'divider',
              bgcolor: (t) => t.palette.custom.sidebarBg,
              py: 2.4,
            }}
          >
            <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={{ xs: 1.8, sm: 2 }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
              >
                <Stack spacing={0.5}>
                  <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap>
                    <Stack direction="row" spacing={0.8} alignItems="center">
                      <Box
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          bgcolor: '#10B981',
                          animation: 'pulseDot 2s infinite',
                        }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {PROFILE.availability}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.4} alignItems="center" sx={{ color: 'text.secondary' }}>
                      <LocationOnRoundedIcon sx={{ fontSize: 14 }} />
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {PROFILE.location}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    &copy; {new Date().getFullYear()} {PROFILE.fullName} &bull; Built with React &amp; Material UI
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.4} alignItems="center">
                  {QUICK_SOCIALS.map((s) => (
                    <Tooltip key={s.label} title={s.label}>
                      <IconButton
                        component="a"
                        href={s.href}
                        target={s.external ? '_blank' : undefined}
                        rel={s.external ? 'noopener noreferrer' : undefined}
                        aria-label={s.label}
                        size="small"
                        sx={{
                          color: 'text.secondary',
                          border: '1px solid',
                          borderColor: 'divider',
                          '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                        }}
                      >
                        {s.icon}
                      </IconButton>
                    </Tooltip>
                  ))}
                </Stack>
              </Stack>
            </Container>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
