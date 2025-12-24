import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { NewUser } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { loginApi, registerApi } from "../services/Service";
import { TextField, Button, Paper, Typography, Box, Container, Alert, Collapse } from "@mui/material"; // הוספתי Collapse
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';

const RegisterPage = () => {
    const { register, handleSubmit, setError, formState: { errors } } = useForm<NewUser>();
    const { login } = useAuth();
    const navigate = useNavigate();

    const onSubmit = async (data: NewUser) => {
        try {
            await registerApi(data);
            const responseLogin = await loginApi({ email: data.email, password: data.password });
            login(responseLogin.user, responseLogin.token);
            navigate("/dashboard");
        } catch (error) {
            setError("root", {
                type: "manual",
                message: "ההרשמה נכשלה. ייתכן שכתובת האימייל כבר קיימת במערכת.",
            });
        }
    };

    return (
        <Container maxWidth="xs" sx={{ mb: 10 }}> {/* הוספת מרווח תחתון */}
            <Paper elevation={6} sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 4 }}>
                <Box sx={{ p: 2, bgcolor: '#f3e5f5', borderRadius: '50%', mb: 2 }}>
                    <PersonAddOutlinedIcon sx={{ fontSize: 30, color: '#9c27b0' }} />
                </Box>
                <Typography component="h1" variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                    הרשמה למערכת
                </Typography>

                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1, width: '100%' }}>
                    {/* שיפרתי את תצוגת השגיאה גם כאן עם Collapse כמו ב-Login */}
                    <Collapse in={!!errors.root} sx={{ width: '100%' }}>
                         <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{errors.root?.message}</Alert>
                    </Collapse>

                    <TextField
                        margin="normal"
                        fullWidth
                        id="name"
                        label="שם מלא"
                        autoFocus
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        {...register("name", { required: "Name is required" })}
                    />

                    <TextField
                        margin="normal"
                        fullWidth
                        id="email"
                        label="כתובת אימייל"
                        type="email"
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: "פורמט אימייל לא תקין",
                            },
                        })}
                    />

                    <TextField
                        margin="normal"
                        fullWidth
                        id="password"
                        label="סיסמה"
                        type="password"
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters",
                            },
                        })}
                    />

                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        color="secondary"
                        sx={{ mt: 3, mb: 2, py: 1.5, fontSize: '1.1rem', borderRadius: 2 }}
                    >
                        הירשם עכשיו
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default RegisterPage;