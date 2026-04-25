import { isTokenExpired } from "@/lib/jwt";
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = () => {
  const token = localStorage.getItem("accessToken");

  // Check if token is missing OR expired
  if (!token || isTokenExpired(token)) {
    // Clean up stale token before redirecting
    if (token) localStorage.removeItem("accessToken");

    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

// Đăng nhập rồi thì không cho vào '/login'
export const PublicRoute = () => {
  const token = localStorage.getItem("accessToken");

  // Only redirect to Home if the token exists AND is still valid
  if (token && !isTokenExpired(token)) {
    return <Navigate to="/" replace />;
  }

  // Optional: Clean up the token here too if it happens to be expired
  if (token && isTokenExpired(token)) {
    localStorage.removeItem("accessToken");
  }

  return <Outlet />;
};
