import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { NewUser } from "../models/auth";
import { useUsers } from "../context/UsersContext";
import { TextField, Button, Paper, Typography, Box, Container, Alert, Collapse, MenuItem } from "@mui/material"; // הוספתי Alert ו-Collapse
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const AddUser = () => {
  const navigate = useNavigate();
  const { addUser } = useUsers();

  // 1. הוספתי את setError לפירוק
  const { register, handleSubmit, setError, formState: { errors } } = useForm<NewUser>();
  const roles = ['customer', 'agent', 'admin'];
  const onSubmit = async (data: NewUser) => {
    try {
      await addUser(data);
      navigate('/dashboard/users');
    } catch (error) {
      console.error("Adding user failed", error);
      // 2. תפסתי את השגיאה והגדרתי הודעה לשדה root
      setError("root", {
        type: "manual",
        message: "נכשל בהוספת המשתמש. ייתכן שכתובת האימייל כבר קיימת במערכת."
      });
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={4} sx={{ mt: 4, p: 4, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
          <PersonAddIcon color="secondary" fontSize="large" />
          <Typography variant="h5" fontWeight="bold">הוספת משתמש חדש</Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>

          {/* 3. הצגת השגיאה בראש הטופס */}
          <Collapse in={!!errors.root} sx={{ width: '100%' }}>
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {errors.root?.message}
            </Alert>
          </Collapse>

          <TextField
            margin="normal"
            fullWidth
            label="שם מלא"
            error={!!errors.name}
            helperText={errors.name?.message}
            {...register("name", { required: "Name is required" })}
          />

          <TextField
            margin="normal"
            fullWidth
            label="אימייל"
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
            label="סיסמה"
            type="password"
            error={!!errors.password}
            helperText={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "סיסמה חייבת להכיל לפחות 6 תווים"
              }
            })}
          />

          <TextField
            select
            margin="normal"
            fullWidth
            label="תפקיד (Role)"
            error={!!errors.role}
            helperText={errors.role?.message}
            {...register("role", { required: "Role is required" })}
          >
            {roles.map((role) => (
              <MenuItem key={role} value={role}>
                {role}
              </MenuItem>
            ))}
          </TextField>

          <Button type="submit" fullWidth variant="contained" color="secondary" sx={{ mt: 3, py: 1.5 }}>
            הוסף משתמש
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default AddUser;