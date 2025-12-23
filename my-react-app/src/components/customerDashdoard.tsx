import { useAuth } from "../context/AuthContext";
import { Button } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
const CustomerDashboard = () => {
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
          צפייה בפניות שלי
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate("tickets/new")}
        >
          יצירת פניה חדשה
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
    
            <Outlet />
       
</>
      
     
  );
};

export default CustomerDashboard;
