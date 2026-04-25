import { useState } from "react";
import { AppContext } from "./app-context";

import { useNavigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  getAccessTokenFromLocalStorage,
  removeTokensFromLocalStorage,
} from "@/lib/jwt";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1, // tránh spam request
    },
  },
});

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthState, setIsAuthState] = useState<boolean>(() => {
    return !!getAccessTokenFromLocalStorage();
  });

  const [isCollapsed, setIsCollapsed] = useState(false);

  const navigate = useNavigate();

  const handleSetIsAuthState = (isAuthState: boolean) => {
    setIsAuthState(isAuthState);
  };

  const clearAuth = () => {
    try {
      removeTokensFromLocalStorage();
      sessionStorage.removeItem("user");
      sessionStorage.removeItem("accessToken");
      sessionStorage.removeItem("refreshToken");
    } catch (error) {
      console.error("Clear Auth error", error);
    }
  };

  const handleLogout = () => {
    clearAuth();
    setIsAuthState(false);
    navigate("/login");
  };

  return (
    <AppContext.Provider
      value={{
        isAuth: isAuthState,
        setIsAuth: handleSetIsAuthState,
        logout: handleLogout,
        isCollapsed,
        setIsCollapsed,
      }}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </AppContext.Provider>
  );
}
