import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { NewUser } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { loginApi, registerApi } from "../services/Service";

const RegisterPage = () => {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<NewUser>();

    const { login } = useAuth();
    const navigate = useNavigate();

    const onSubmit = async (data: NewUser) => {
        try {
            const response=await registerApi(data)
            console.log(response)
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
        <form onSubmit={handleSubmit(onSubmit)}>
            {/* הצגת שגיאות כלליות */}
            {errors.root && (
                <div style={{ color: "red", marginBottom: "10px" }}>
                    {errors.root.message}
                </div>
            )}

            <div>
                <label htmlFor="name">Name:</label>
                <input
                    id="name" // תיקון מזהה מ-text ל-name
                    type="text"
                    placeholder="Name"
                    {...register("name", {
                        required: "Name is required"
                    })}
                />
                {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
            </div>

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

            <button type="submit">Register</button> 
        </form>
    );
};

export default RegisterPage;