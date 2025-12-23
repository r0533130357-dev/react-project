import { useAuth } from "../context/AuthContext";
import { Button } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
const AgentDashboard = () => {
    const context = useAuth();
    const navigate = useNavigate();


    if (!context?.user) return <div>Please Login</div>;

    return (
     <>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate("tickets")}
                >
                    צפייה בטיקטים
                </Button>
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => {
                        context.logout();
                        navigate("/login");
                    }}
                >
                    Logout
                </Button>
                
                   
                 <Outlet></Outlet>
    </>

      
    );
};

export default AgentDashboard;