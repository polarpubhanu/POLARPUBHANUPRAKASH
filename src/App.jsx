import React, { useMemo, useState, useEffect } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  IconButton,
  Button,
  Stack,
  Container,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { getAppTheme } from './theme/theme';
import Sidebar, { NAV_VIEWS, SIDEBAR_WIDTH } from './components/Sidebar';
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

function getInitialView() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_VIEWS.includes(hash) ? hash : 'overview';
}

export default function App() {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme-mode') || 'light';
    } catch {
      return 'light';
    }
  });
  const [activeView, setActiveView] = useState(getInitialView);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-theme-mode', mode);
    } catch {
      // ignore
    }
  }, [mode]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VALID_VIEWS.includes(hash)) {
        setActiveView(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectView = (viewId) => {
    setActiveView(viewId);
    window.history.replaceState(null, '', `#${viewId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const theme = useMemo(() => getAppTheme(mode), [mode]);
  const meta = VIEW_TITLES[activeView] || VIEW_TITLES.overview;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Sidebar
          activeView={activeView}
          onSelectView={handleSelectView}
          mode={mode}
          onToggleMode={() => setMode((prev) => (prev === 'light' ? 'dark' : 'light'))}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        {/* Right Main Workspace Canvas */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: { xs: '100%', md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Slim Top Header Bar */}
          <Box
            component="header"
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 100,
              px: { xs: 2, sm: 3, md: 4 },
              py: 1.8,
              bgcolor: (t) =>
                t.palette.mode === 'light' ? 'rgba(243, 245, 249, 0.92)' : 'rgba(11, 17, 32, 0.92)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
                <IconButton
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open navigation sidebar"
                  sx={{ display: { md: 'none' }, color: 'text.primary' }}
                >
                  <MenuRoundedIcon />
                </IconButton>
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                  >
                    {meta.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}
                  >
                    {meta.subtitle}
                  </Typography>
                </Box>
              </Stack>

              <Button
                size="small"
                variant="outlined"
                component="a"
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                startIcon={<DownloadRoundedIcon fontSize="small" />}
                sx={{ display: { xs: 'inline-flex', md: 'none' }, whiteSpace: 'nowrap' }}
              >
                CV
              </Button>
            </Stack>
          </Box>

          {/* Active View Content */}
          <Container
            maxWidth="lg"
            sx={{
              py: { xs: 3, sm: 4 },
              px: { xs: 2, sm: 3, md: 4 },
              flexGrow: 1,
            }}
          >
            {activeView === 'overview' && <OverviewView onNavigate={handleSelectView} />}
            {activeView === 'experience' && <ExperienceView />}
            {activeView === 'projects' && <ProjectsView />}
            {activeView === 'skills' && <SkillsView />}
            {activeView === 'contact' && <ContactView />}
          </Container>

          {/* Subtle Workspace Footer */}
          <Box
            component="footer"
            sx={{
              px: { xs: 2, sm: 3, md: 4 },
              py: 2.2,
              borderTop: '1px solid',
              borderColor: 'divider',
              color: 'text.secondary',
            }}
          >
            <Typography variant="caption">
              &copy; {new Date().getFullYear()} {PROFILE.fullName} &bull; Built with React &amp; Material UI
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
