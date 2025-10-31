import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, NavLink, useLocation } from 'react-router-dom'
import Login from './components/Login'
import Profile from './components/Profile'
import Goals from './components/Goals'
import Metrics from './components/Metrics'
import MonthDiet from './components/MonthDiet'
import { Box, AppBar, Toolbar, Typography, Tabs, Tab, Container, ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import Register from './components/Register'

const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#9b9ff2',
      dark: '#4c5fc7',
    },
    secondary: {
      main: '#764ba2',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
  },
});

interface UserData {
  isLoggedIn: boolean;
  username: string;
  profile: {
    sex: string;
    height: number;
  };
  currentStats: {
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
    objective: string;
    mealsPerDay: number;
  };
  metricsHistory: Array<{
    date: string;
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
  }>;
}

// Navigation component to handle tab selection based on current route
function Navigation() {
  const location = useLocation()
  const routeToTab: { [key: string]: number } = {
    '/profile': 0,
    '/goals': 1,
    '/metrics': 2,
    '/diet': 3,
  }
  const currentTab = routeToTab[location.pathname] ?? 0

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Tabs value={currentTab} aria-label="navigation tabs">
          <Tab label="Profile" component={NavLink} to="/profile" />
          <Tab label="Stats" component={NavLink} to="/goals" />
          <Tab label="Metrics" component={NavLink} to="/metrics" />
          <Tab label="Diet Plan" component={NavLink} to="/diet" />
        </Tabs>
      </Container>
    </Box>
  )
}

function App() {
  const [userData, setUserData] = useState<UserData>({
    isLoggedIn: false,
    username: '',
    profile: {
      sex: '',
      height: 0,
    },
    currentStats: {
      weight: 0,
      skeletalMuscleMass: 0,
      bodyFatPercent: 0,
      objective: '',
      mealsPerDay: 3,
    },
    metricsHistory: [],
  })

  const handleLogin = (username: string, _password: string) => {
    // For now, just set logged in - backend will handle validation later
    setUserData(prev => ({
      ...prev,
      isLoggedIn: true,
      username,
    }))
  }

  const handleLogout = () => {
    setUserData({
      isLoggedIn: false,
      username: '',
      profile: {
        sex: '',
        height: 0,
      },
      currentStats: {
        weight: 0,
        skeletalMuscleMass: 0,
        bodyFatPercent: 0,
        objective: '',
        mealsPerDay: 3,
      },
      metricsHistory: [],
    })
  }

  const handleUpdateProfile = (sex: string, height: number) => {
    setUserData(prev => ({
      ...prev,
      profile: {
        sex,
        height,
      },
    }))
  }

  const handleUpdateStats = (stats: {
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
    objective: string;
    mealsPerDay: number;
  }) => {
    setUserData(prev => ({
      ...prev,
      currentStats: stats,
    }))
  }

  const handleAddMetric = (metric: {
    date: string;
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
  }) => {
    setUserData(prev => ({
      ...prev,
      metricsHistory: [...prev.metricsHistory, metric],
    }))
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        {!userData.isLoggedIn ? (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        ) : (
          <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
            <AppBar position="static" elevation={2} sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <Toolbar>
                <FitnessCenterIcon sx={{ mr: 2, fontSize: 32 }} />
                <Typography variant="h5" component="h1" fontWeight={700}>
                  Personal Trainer Dashboard
                </Typography>
              </Toolbar>
            </AppBar>

            <Navigation />

            <Box sx={{ minHeight: 'calc(100vh - 128px)' }}>
              <Routes>
                <Route
                  path="/profile"
                  element={
                    <Profile
                      profile={{ username: userData.username, ...userData.profile }}
                      onUpdateProfile={handleUpdateProfile}
                      onLogout={handleLogout}
                    />
                  }
                />
                <Route
                  path="/goals"
                  element={
                    <Goals
                      currentStats={userData.currentStats}
                      onUpdateStats={handleUpdateStats}
                    />
                  }
                />
                <Route
                  path="/metrics"
                  element={
                    <Metrics
                      currentStats={userData.currentStats}
                      metricsHistory={userData.metricsHistory}
                      onAddMetric={handleAddMetric}
                    />
                  }
                />
                <Route
                  path="/diet"
                  element={<MonthDiet currentStats={userData.currentStats} />}
                />
                <Route path="*" element={<Navigate to="/profile" replace />} />
              </Routes>
            </Box>
          </Box>
        )}
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
