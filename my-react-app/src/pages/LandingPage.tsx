import { Box, Button, Typography, Container, Grid, Paper, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import GroupIcon from '@mui/icons-material/Group';
import ArrowBackIcon from '@mui/icons-material/ArrowBack'; // חץ שמאלה לעברית

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ overflowX: 'hidden' }}>
      
      {/* --- Hero Section: עיצוב נקי ועדין --- */}
      <Box
        sx={{
          background: 'linear-gradient(180deg, #e3f2fd 0%, #ffffff 100%)', // גרדיאנט תכלת עדין ללבן
          py: 10,
          borderRadius: 4,
          textAlign: 'center',
          mb: 6,
        }}
      >
        <Container maxWidth="md">
            <Box sx={{ animation: 'fadeIn 1s ease-in' }}>
                <Box 
                    sx={{ 
                        width: 100, height: 100, 
                        bgcolor: 'white', borderRadius: '50%', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        mx: 'auto', mb: 3,
                        boxShadow: '0 8px 20px rgba(0,0,0,0.05)'
                    }}
                >
                    <SupportAgentIcon sx={{ fontSize: 60, color: '#42a5f5' }} />
                </Box>
                
                <Typography variant="h3" component="h1" fontWeight="700" gutterBottom sx={{ color: '#2c3e50' }}>
                  מערכת פניות חכמה
                </Typography>
                <Typography variant="h6" sx={{ mb: 5, color: '#546e7a', fontWeight: 300, maxWidth: '600px', mx: 'auto' }}>
                  הפתרון האלגנטי לניהול שירות לקוחות. פשוט, מהיר ומותאם בדיוק לצרכים שלכם.
                </Typography>

                <Stack direction="row" spacing={2} justifyContent="center">
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate("/register")}
                    startIcon={<ArrowBackIcon />} // חץ מצביע לכיוון הקריאה
                    sx={{
                      px: 4, py: 1.2,
                      borderRadius: 50,
                      bgcolor: '#42a5f5',
                      fontSize: '1rem',
                      boxShadow: '0 4px 12px rgba(66, 165, 245, 0.3)',
                      '&:hover': { bgcolor: '#2196f3' }
                    }}
                  >
                    התחל בחינם
                  </Button>
                  <Button
                    variant="text"
                    size="large"
                    onClick={() => navigate("/login")}
                    sx={{
                      px: 4, py: 1.2,
                      borderRadius: 50,
                      bgcolor: '#f5f5f5',
                      color: '#546e7a',
                      fontSize: '1rem',
                      '&:hover': { bgcolor: '#e7e3e3ff' }
                    }}
                  >
                    יש לי כבר חשבון
                  </Button>
                </Stack>
            </Box>
        </Container>
      </Box>

      {/* --- Features Section: 3 קוביות בשורה --- */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Typography variant="h5" textAlign="center" fontWeight="600" color="#37474f" gutterBottom sx={{ mb: 5 }}>
          היתרונות שלנו
        </Typography>
        
        <Grid container spacing={3} justifyContent="center">
          {/* שימוש ב-sm=4 מבטיח 3 בשורה גם במסכים בינוניים */}
          {[
            { icon: <SpeedIcon fontSize="large" />, title: "מהירות", text: "ממשק מהיר ללא המתנות מיותרות.", color: "#42a5f5" }, // תכלת
            { icon: <SecurityIcon fontSize="large" />, title: "אבטחה", text: "המידע שלכם שמור ומוגן.", color: "#66bb6a" }, // ירוק עדין
            { icon: <GroupIcon fontSize="large" />, title: "צוות", text: "ניהול הרשאות וצוותים בקלות.", color: "#ab47bc" }, // סגול עדין
          ].map((feature, index) => (
            <Grid item xs={12} sm={4} key={index}> 
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  textAlign: 'center',
                  borderRadius: 3,
                  bgcolor: '#ffffff',
                  border: '1px solid #f0f0f0',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                    borderColor: 'transparent'
                  }
                }}
              >
                <Box sx={{
                    width: 60, height: 60, borderRadius: '20px',
                    bgcolor: `${feature.color}10`, color: feature.color, // צבע רקע שקוף מאוד
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    mx: 'auto', mb: 2
                }}>
                    {feature.icon}
                </Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom color="text.primary">{feature.title}</Typography>
                <Typography variant="body2" color="text.secondary">{feature.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default LandingPage;