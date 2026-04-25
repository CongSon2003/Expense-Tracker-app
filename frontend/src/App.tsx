import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { ROUTES } from "./lib/utils";
import Dashboard from "./pages/Dashboard";
// import AuthLayout from "./components/AuthLayout";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/auth/login/login";
import { ProtectedRoute, PublicRoute } from "./components/ProtectedRoute";
import Transaction from "./pages/Transaction";

export default function App() {
  return (
    <>
      <Routes>
        {/* PUBLIC */}
        <Route element={<PublicRoute />}>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        </Route>

        {/* PRIVATE */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            {/* future routes */}
            <Route path="transaction" element={<Transaction />} />
            <Route path="expense" element={<div>Expense</div>} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
