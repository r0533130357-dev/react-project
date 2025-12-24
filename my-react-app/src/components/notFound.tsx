import { Box, Button, Container, Typography, Paper, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'; // חץ ימינה כי אנחנו ב-RTL
import SearchOffIcon from '@mui/icons-material/SearchOff';

// אנימציית ציפה עדינה
const floatAnimation = {
    '@keyframes float': {
        '0%': { transform: 'translateY(0px)', opacity: 0 },
        '100%': { transform: 'translateY(-20px)', opacity: 1 },
    },
    animation: 'float 0.8s ease-out forwards',
};

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                // רקע גרדיאנט עדין מאוד
                background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                p: 2
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={0}
                    sx={{
                        ...floatAnimation, // החלת האנימציה
                        p: { xs: 4, md: 8 },
                        textAlign: 'center',
                        borderRadius: '32px',
                        bgcolor: 'rgba(255,255,255,0.9)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
                        border: '1px solid rgba(255,255,255,0.5)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* אלמנט דקורטיבי ברקע */}
                    <SearchOffIcon sx={{
                        position: 'absolute',
                        top: '-10%',
                        left: '-10%',
                        fontSize: '300px',
                        color: 'rgba(25, 118, 210, 0.03)',
                        transform: 'rotate(-15deg)',
                        pointerEvents: 'none'
                    }} />

                    {/* האייקון המרכזי */}
                    <Box sx={{ 
                        display: 'inline-flex', 
                        p: 3, 
                        borderRadius: '50%', 
                        bgcolor: 'rgba(25, 118, 210, 0.08)', 
                        color: '#1976d2',
                        mb: 4,
                        boxShadow: '0 8px 24px rgba(25, 118, 210, 0.15)'
                    }}>
                        <SearchOffIcon sx={{ fontSize: 80 }} />
                    </Box>

                    {/* טקסט ה-404 הגדול */}
                    <Typography 
                        variant="h1" 
                        sx={{ 
                            fontWeight: 900, 
                            fontSize: { xs: '6rem', md: '8rem' },
                            lineHeight: 1,
                            // טקסט עם גרדיאנט
                            background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 2
                        }}
                    >
                        404
                    </Typography>

                    <Typography variant="h4" fontWeight="700" color="#2c3e50" gutterBottom>
                        אופס! העמוד לא נמצא
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{ mb: 5, maxWidth: '400px', mx: 'auto' }}>
                        מצטערים, אבל הקישור שלחצת עליו כנראה שבור או שהדף הוסר. בוא נחזיר אותך למקום מבטחים.
                    </Typography>

                    {/* כפתורי פעולה */}
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<HomeIcon />}
                            onClick={() => navigate('/')}
                            sx={{ 
                                borderRadius: '12px', 
                                py: 1.5, px: 4, 
                                fontWeight: 600,
                                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                                background: 'linear-gradient(45deg, #1976d2 30%, #1565c0 90%)',
                            }}
                        >
                            חזרה לדף הבית
                        </Button>
                        <Button
                            variant="outlined"
                            size="large"
                            startIcon={<ArrowForwardIcon />}
                            onClick={() => navigate(-1)} // חזרה לדף הקודם
                            sx={{ 
                                borderRadius: '12px', 
                                py: 1.5, px: 4, 
                                fontWeight: 600,
                                borderWidth: '2px',
                                '&:hover': { borderWidth: '2px' }
                            }}
                        >
                            חזור אחורה
                        </Button>
                    </Stack>
                </Paper>
            </Container>
        </Box>
    );
};

export default NotFound;