import { useState } from "react";
import {
  ThemeProvider,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Drawer,
  Box,
  Grid,
  Card,
  CardContent,
  Container
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { lightTheme, darkTheme } from "./theme";

const drawerWidth = 220;

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />

      {/* ================= AppBar ================= */}
      <AppBar position="fixed">
        <Toolbar>
          <DashboardIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Responsive Admin Dashboard
          </Typography>
          <Button
            color="inherit"
            startIcon={darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            onClick={() => setDarkMode(!darkMode)}
          >
            Toggle Theme
          </Button>
        </Toolbar>
      </AppBar>

      {/* ================= Sidebar ================= */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle1">Menu</Typography>
          <Typography variant="body2">Dashboard</Typography>
          <Typography variant="body2">Reports</Typography>
          <Typography variant="body2">Settings</Typography>
        </Box>
      </Drawer>

      {/* ================= Main Content ================= */}
      <Box component="main" sx={{ flexGrow: 1, ml: `${drawerWidth}px` }}>
        <Toolbar />

        <Container sx={{ mt: 3 }}>
          {/* ===== Part (a): Landing Section ===== */}
          <Typography variant="h4" gutterBottom align="center">
            Responsive Landing Section
          </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">Feature One</Typography>
                  <Typography variant="body2">
                    This section stacks on mobile and appears side-by-side on larger screens.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">Feature Two</Typography>
                  <Typography variant="body2">
                    Material UI Grid and breakpoints make responsive layouts easy.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* ===== Part (b + c): Dashboard Cards ===== */}
          <Typography variant="h5" gutterBottom>
            Dashboard Panels
          </Typography>

          <Grid container spacing={3}>
            {[1, 2, 3, 4].map((item) => (
              <Grid item xs={12} sm={6} md={3} key={item}>
                <Card elevation={6}>
                  <CardContent>
                    <Typography variant="h6">Panel {item}</Typography>
                    <Typography variant="body2">
                      Auto-adjusting card layout based on screen size.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
