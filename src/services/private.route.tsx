import { Navigate, Outlet } from "react-router-dom";
import { authService } from "../services/auth.service";

const PrivateRoute: React.FC = () => {
  return authService.isAuthenticated() ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
