import type { ReactNode } from "react";
import { AppBar, Toolbar, Typography, Button, Box, Container, Stack } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HomeIcon from '@mui/icons-material/Home';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import LowPriorityIcon from '@mui/icons-material/LowPriority';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const MainLayout = ({ children }: { children: ReactNode }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // פונקציית עזר לבדיקה אם כפתור פעיל (כדי לצבוע אותו)
  const isActive = (path: string) => location.pathname.includes(path);

  // כפתור תפריט מעוצב
  const NavButton = ({ label, icon, path, onClick }: any) => {
      const active = isActive(path);
      return (
        <Button 
            startIcon={icon} 
            onClick={onClick || (() => navigate(path))}
            sx={{ 
                color: active ? '#1976d2' : '#555', 
                fontWeight: 600, 
                borderRadius: '12px', 
                px: 2, 
                bgcolor: active ? 'white' : 'transparent', 
                boxShadow: active ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                '&:hover': { bgcolor: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' } 
            }}
        >
            {label}
        </Button>
      );
  };

  const BrandLogo = () => (
    <Box 
        onClick={() => navigate("/")}
        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: 1.5 }}
    >
        <Box sx={{
            bgcolor: '#1976d2',
            color: 'white',
            p: 1,
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(25, 118, 210, 0.2)'
        }}>
            <SupportAgentIcon />
        </Box>
        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 800, color: '#333', letterSpacing: '-0.5px', display: { xs: 'none', sm: 'block' } }}>
          Support<Box component="span" sx={{ color: '#1976d2' }}>Flow</Box>
        </Typography>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <AppBar position="sticky" color="default" elevation={0} sx={{ bgcolor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #eaeaea' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
            
            {/* 1. צד שמאל: התחברות / הרשמה / התנתקות */}
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
              {!user ? (
                <Stack direction="row" spacing={2}>
                   <Button 
                    variant="contained" 
                    startIcon={<PersonAddIcon />} 
                    onClick={() => navigate("/register")}
                    sx={{ 
                        bgcolor: '#1976d2',
                        fontWeight: 700,
                        borderRadius: '12px',
                        px: 3,
                        boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                        '&:hover': { bgcolor: '#1565c0' }
                    }}
                  >
                    הרשמה
                  </Button>
                  <Button 
                    variant="text"
                    startIcon={<LoginIcon />} 
                    onClick={() => navigate("/login")}
                    sx={{ color: '#555', fontWeight: 600 }}
                  >
                    התחברות
                  </Button>
                </Stack>
              ) : (
                <Button 
                    variant="outlined" 
                    color="error" 
                    endIcon={<LogoutIcon />} 
                    onClick={handleLogout}
                    sx={{ borderRadius: '12px', px: 3, fontWeight: 600 }}
                >
                  התנתק
                </Button>
              )}
            </Box>

            {/* 2. אמצע: תפריט ניווט מלא (מוסתר במובייל) */}
            <Box sx={{ flex: 3, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
                <Stack direction="row" spacing={0.5} sx={{ bgcolor: '#f5f5f5', p: 0.5, borderRadius: '16px' }}>
                    
                    {/* כפתורים קבועים */}
                    <NavButton label="בית" icon={<HomeIcon />} path="/" />
                    
                    {/* כפתורי מנהל */}
                    {user?.role === 'admin' && (
                        <>
                            <NavButton label="דשבורד" icon={<DashboardIcon />} path="/dashboard" />
                            <NavButton label="טיקטים" icon={<ConfirmationNumberIcon />} path="/dashboard/tickets" />
                            <NavButton label="משתמשים" icon={<PeopleAltIcon />} path="/dashboard/users" />
                            <NavButton label="סטטוסים" icon={<LowPriorityIcon />} path="/dashboard/prioritiesAndStatuses" />
                        </>
                    )}

                    {/* כפתורי לקוח */}
                    {user?.role === 'customer' && (
                        <>
                            <NavButton label="דשבורד" icon={<DashboardIcon />} path="/dashboard" />
                            <NavButton label="הפניות שלי" icon={<ConfirmationNumberIcon />} path="/dashboard/tickets" />
                            <NavButton label="פניה חדשה" icon={<AddCircleOutlineIcon />} path="/dashboard/tickets/new" />
                        </>
                    )}

                    {/* כפתורי נציג */}
                    {user?.role === 'agent' && (
                        <>
                            <NavButton label="דשבורד" icon={<DashboardIcon />} path="/dashboard" />
                            <NavButton label="טיפול בטיקטים" icon={<ConfirmationNumberIcon />} path="/dashboard/tickets" />
                        </>
                    )}

                </Stack>
            </Box>

            {/* 3. צד ימין: לוגו */}
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                <BrandLogo />
            </Box>

          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      <Box component="footer" sx={{ py: 4, px: 2, mt: 'auto', backgroundColor: 'white', borderTop: '1px solid #eee', textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          © {new Date().getFullYear()} racheli cohen מערכות תמיכה מתקדמות.
        </Typography>
      </Box>
    </Box>
  );
};

export default MainLayout;