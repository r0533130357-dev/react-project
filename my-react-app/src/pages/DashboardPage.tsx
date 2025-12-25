import CustomerDashboard from "../components/customerDashdoard";
import AgentDashboard from "../components/agentDaxshboard";
import AdminDashboard from "../components/adminDashboard";
import { useAuth } from "../context/AuthContext";
import NotFound from "../components/notFound";

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  switch (user?.role) {
    case "customer":
      return <CustomerDashboard />;
    case "agent":
      return <AgentDashboard />;
    case "admin":
      return <AdminDashboard />;
    default:
      return <NotFound/>
  }
};

export default Dashboard;
