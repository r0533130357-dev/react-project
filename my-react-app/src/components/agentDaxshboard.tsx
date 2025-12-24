import { useAuth } from "../context/AuthContext";
import { Grid, Paper, Typography, Box, Avatar, Container } from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const AgentDashboard = () => {
    const context = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // בדיקה: האם אנחנו בדף הראשי או בתת-עמוד?
    const isMainDashboard = location.pathname === "/dashboard";

    if (!context?.user) return <div>Please Login</div>;

    // רכיב כרטיסיית תפריט (אותו עיצוב בדיוק כמו אצל המנהל)
    const MenuCard = ({ title, subtitle, icon, color, onClick }: any) => (
        <Paper
            elevation={0}
            onClick={onClick}
            sx={{
                position: 'relative',
                overflow: 'hidden',
                p: 4,
                height: '100%',
                minHeight: '280px',
                cursor: 'pointer',
                borderRadius: '30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: 3,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                border: '1px solid rgba(255,255,255,0.6)',
                bgcolor: 'rgba(255,255,255,0.9)', 
                backdropFilter: 'blur(20px)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
                '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: `0 25px 50px ${color}25`,
                    borderColor: color,
                }
            }}
        >
            <Avatar 
                variant="rounded"
                sx={{ 
                    bgcolor: `${color}15`, 
                    color: color, 
                    width: 90, height: 90, 
                    borderRadius: '24px',
                    mb: 1,
                }}
            >
                {icon}
            </Avatar>
            <Box sx={{ zIndex: 1 }}>
                <Typography variant="h5" fontWeight="800" color="#2c3e50" gutterBottom>{title}</Typography>
                <Typography variant="body1" color="text.secondary" fontWeight="500">{subtitle}</Typography>
            </Box>
            
            <Box sx={{ 
                position: 'absolute', bottom: 20, left: 20, 
                opacity: 0, transition: '0.3s',
                transform: 'translateX(10px)',
                color: color,
                '.MuiPaper-root:hover &': { opacity: 1, transform: 'translateX(0)' }
            }}>
                <ArrowBackIosNewIcon fontSize="medium" />
            </Box>
        </Paper>
    );

    return (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 8 }}>
            
            {isMainDashboard ? (
                <Box sx={{ animation: 'fadeIn 0.5s ease-out' }}>
                    
                    {/* --- באנר עליון (צבעים חמים לנציג - כתום/אדום) --- */}
                    <Paper 
                        elevation={0}
                        sx={{ 
                            p: { xs: 3, md: 5 }, 
                            mb: 8, 
                            borderRadius: '32px',
                            // גרדיאנט כתום-אדום חזק
                            background: 'linear-gradient(135deg, #42a5f5 0%, #7e57c2 100%)', 
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 20px 40px rgba(216, 67, 21, 0.25)'
                        }}
                    >
                        {/* אלמנטים דקורטיביים ברקע */}
                        <Box sx={{ position: 'absolute', top: -60, left: -60, width: 250, height: 250, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: '50%' }} />
                        <Box sx={{ position: 'absolute', bottom: -40, right: 150, width: 180, height: 180, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: '50%' }} />

                        <Box sx={{ textAlign: 'right', mr: 3, zIndex: 1 }}>
                            <Typography variant="h3" fontWeight="900" sx={{ mb: 1, letterSpacing: '-1px' }}>
                                שולחן עבודה
                            </Typography>
                            <Typography variant="h6" sx={{ opacity: 0.95, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 1, flexDirection: 'row-reverse' }}>
                                ברוך הבא, נציג 
                                <Box component="span" fontWeight="800" sx={{ borderBottom: '2px solid rgba(255,255,255,0.4)' }}>{context.user.name}</Box>
                            </Typography>
                        </Box>
                        
                        <Avatar 
                            sx={{ 
                                width: { xs: 70, md: 100 }, 
                                height: { xs: 70, md: 100 }, 
                                bgcolor: 'rgba(255,255,255,0.25)', 
                                border: '4px solid rgba(255,255,255,0.4)',
                                backdropFilter: 'blur(10px)',
                                boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                            }}
                        >
                            <SupportAgentIcon sx={{ fontSize: { xs: 40, md: 55 } }} />
                        </Avatar>
                    </Paper>

                    {/* --- כרטיסיות תפריט לנציג --- */}
                    <Box sx={{ mt: -12, px: { xs: 0, md: 4 }, position: 'relative', zIndex: 2 }}>
                        <Grid container spacing={4} justifyContent="center" alignItems="stretch">
                            
                            {/* כרטיס 1: כל הפניות */}
                            <Grid item xs={12} md={4}>
                                <MenuCard
                                    title="כל הפניות"
                                    subtitle="מאגר הטיקטים המלא"
                                    icon={<ConfirmationNumberIcon sx={{ fontSize: 45 }} />}
                                    color="#FF5722" // כתום כהה
                                    onClick={() => navigate("tickets")}
                                />
                            </Grid>

                            {/* כרטיס 2: המשימות שלי (כרגע מוביל לאותו מקום, בעתיד אפשר לסנן) */}
                            <Grid item xs={12} md={4}>
                                <MenuCard
                                    title="המשימות שלי"
                                    subtitle="פניות שמשויכות אלי"
                                    icon={<AssignmentIndIcon sx={{ fontSize: 45 }} />}
                                    color="#FFA000" // ענבר
                                    onClick={() => navigate("tickets")}
                                />
                            </Grid>

                             {/* כרטיס 3: פניות סגורות */}
                             <Grid item xs={12} md={4}>
                                <MenuCard
                                    title="פניות שטופלו"
                                    subtitle="ארכיון פניות שנסגרו"
                                    icon={<TaskAltIcon sx={{ fontSize: 45 }} />}
                                    color="#43A047" // ירוק כהה
                                    onClick={() => navigate("tickets")}
                                />
                            </Grid>

                        </Grid>
                    </Box>

                </Box>
            ) : (
                /* אזור תוכן פנימי (Outlet) */
                <Box sx={{ animation: 'fadeInUp 0.4s ease-out' }}>
                    <Paper 
                        elevation={0}
                        sx={{ 
                            bgcolor: 'white', 
                            p: { xs: 2, md: 6 }, 
                            borderRadius: '32px', 
                            minHeight: '600px',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
                            border: '1px solid #f0f0f0',
                            maxWidth: '1600px',
                            mx: 'auto'
                        }}
                    >
                        <Outlet />
                    </Paper>
                </Box>
            )}

        </Container>
    );
};

export default AgentDashboard;