import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Loading from "./components/loading";
import { useEffect } from "react";

type RoleGuardProps = {
    allowedRoles: string[];
    children: React.ReactNode;
};

export default function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
    const navigate = useNavigate();
    const { user, isAuthenticated, loading } = useAuth();

    useEffect(() => {
        if (!loading) {
            if (!isAuthenticated || !user) {
                navigate('/login');
                return;
            }
            if (!allowedRoles.includes(user.role)) {
                navigate('/dashboard');
                return;
            }
        }
    }, [isAuthenticated, user, loading, , navigate, allowedRoles]);

    if (loading) {
        return <Loading />;
    }

    if (!isAuthenticated || !user || !allowedRoles.includes(user.role)) {
        return null;
    }

    return <>{children}</>;
}
