import { Routes, Route } from "react-router-dom";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Dashboard from "./pages/DashboardPage";
import Tickets from "./components/tickets";
import AddTicket from "./components/addTicket";
import AuthGuard from "./authGuard";
import Comments from "./components/comments"
import Users from "./components/users";
import AddUser from "./components/addUser";
import PrioritiesAndStatuses from "./components/prioritiesAndStatuses";
import NotFound from "./components/notFound";
import LandingPage from "./pages/LandingPage"; // ייבוא דף הנחיתה
import MainLayout from "./components/MainLayout"; // ייבוא ה-Layout

const Routers = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} /> {/* דף הבית */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound/>} />
        <Route path="/dashboard" element={<AuthGuard allowedRoles={["admin","customer","agent"]}><Dashboard /></AuthGuard>}>
          <Route path="tickets" element={<Tickets />} />
          <Route path="tickets/new" element={<AuthGuard allowedRoles={["customer"]}><AddTicket /></AuthGuard>} />
          <Route path="tickets/:id" element={<Comments />} />
          <Route path="users" element={<AuthGuard allowedRoles={["admin"]}><Users /></AuthGuard>}>
            <Route path="new" element={<AddUser />} />
          </Route>
          <Route path="prioritiesAndStatuses" element={<AuthGuard allowedRoles={["admin"]}><PrioritiesAndStatuses /></AuthGuard>} />
        </Route>
      </Routes>
    </MainLayout>
  );
}

export default Routers;