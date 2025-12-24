import { useState } from "react";
import { useForm } from "react-hook-form";
import type { LoginFormData } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { loginApi } from "../services/Service";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Paper, Typography, Box, Container, Link, Alert, Collapse, InputAdornment, IconButton } from "@mui/material";
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const LoginPage = () => {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginFormData>();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data: LoginFormData) => {
    try {
        const response = await loginApi(data);
        login(response.user, response.token); 
        navigate("/dashboard");
    } catch (error) {
        console.error("Login failed", error);
        setError("root", {
            type: "manual",
            message: "אופס! נראה שיש טעות בשם המשתמש או בסיסמה 🙈"
        });
    }
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  return (
    <Container maxWidth="xs" sx={{ mb: 10 }}> {/* הוספת מרווח תחתון לקונטיינר */}
      <Paper 
        elevation={0} 
        sx={{ 
            mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', 
            borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
            border: '1px solid rgba(0,0,0,0.05)',
            // אפשר להוסיף גם כאן mb אם רוצים
        }}
      >
        <Box sx={{ p: 2, bgcolor: '#e3f2fd', borderRadius: '20px', mb: 2, boxShadow: '0 4px 12px rgba(33, 150, 243, 0.15)' }}>
            <LockOutlinedIcon sx={{ fontSize: 32, color: '#1976d2' }} />
        </Box>

        <Typography component="h1" variant="h5" sx={{ fontWeight: '800', mb: 1, color: '#2c3e50' }}>
          ברוכים השבים!
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            הכנס את הפרטים כדי להתחבר למערכת
        </Typography>
        
        <Collapse in={!!errors.root} sx={{ width: '100%' }}>
            <Alert 
                severity="error" 
                sx={{ mb: 3, borderRadius: '12px', width: '100%', fontWeight: 600, boxShadow: '0 2px 8px rgba(211, 47, 47, 0.1)' }}
            >
                {errors.root?.message}
            </Alert>
        </Collapse>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            fullWidth
            id="email"
            label="כתובת אימייל"
            autoComplete="email"
            autoFocus
            variant="outlined"
            InputProps={{
                startAdornment: (
                  <InputAdornment position="start"><EmailOutlinedIcon color="action" /></InputAdornment>
                ),
                sx: { borderRadius: '12px' }
            }}
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register("email", {
              required: "שדה אימייל הוא חובה",
              pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: "פורמט אימייל לא תקין" },
            })}
          />
          
          <TextField
            margin="normal"
            fullWidth
            label="סיסמה"
            type={showPassword ? "text" : "password"}
            id="password"
            autoComplete="current-password"
            InputProps={{
                startAdornment: (
                  <InputAdornment position="start"><VpnKeyOutlinedIcon color="action" /></InputAdornment>
                ),
                endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleClickShowPassword} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                ),
                sx: { borderRadius: '12px' }
            }}
            error={!!errors.password}
            helperText={errors.password?.message}
            {...register("password", {
              required: "שדה סיסמה הוא חובה",
              minLength: { value: 6, message: "הסיסמה חייבת להכיל לפחות 6 תווים" },
            })}
          />
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ 
                mt: 4, mb: 2, py: 1.5, fontSize: '1.1rem', fontWeight: 700, borderRadius: '12px',
                boxShadow: '0 8px 16px rgba(25, 118, 210, 0.2)',
                '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 20px rgba(25, 118, 210, 0.3)' },
                transition: 'all 0.2s'
            }}
          >
            התחבר
          </Button>

          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Typography variant="body2" color="text.secondary">
              עדין אין לך משתמש?{' '}
              <Link component="button" variant="body2" onClick={() => navigate("/register")} sx={{ fontWeight: 'bold', textDecoration: 'none' }}>
                הרשמה למערכת
              </Link>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default LoginPage;