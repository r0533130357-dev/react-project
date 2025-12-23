import { useForm } from "react-hook-form";
import type { LoginFormData } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { loginApi } from "../services/Service";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const { login } = useAuth();
  const navigate = useNavigate(); // שינוי ל-camelCase (סטנדרט נכון)

  const onSubmit = async (data: LoginFormData) => {
    try {
        const response = await loginApi(data);
        // בהנחה שה-Service שלך מחזיר את המידע הנקי (לפי השיחה הקודמת)
        login(response.user, response.token); 
        navigate("/dashboard");
    } catch (error) {
        console.error("Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "פורמט אימייל לא תקין",
            },
          })}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />
        {errors.password && (
          <p style={{ color: "red" }}>{errors.password.message}</p>
        )}
      </div>

      <button type="submit">Login</button>

      {/* --- החלק החדש שהוספנו --- */}
      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <span>עדין לא נרשמת? </span>
        <span 
            onClick={() => navigate("/register")} // מעבר לעמוד הרשמה
            style={{ 
                color: "blue", 
                cursor: "pointer", 
                textDecoration: "underline",
                fontWeight: "bold"
            }}
        >
            כניסה להרשמה
        </span>
      </div>
      
    </form>
  );
};

export default LoginPage;