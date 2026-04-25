import { createContext, useContext } from "react";

type AppContextType = {
  isAuth: boolean;
  setIsAuth: (isAuth: boolean) => void;
  logout: () => void;
  isCollapsed: boolean;
  setIsCollapsed: (isCollapsed: boolean) => void;
};

export const AppContext = createContext<AppContextType>({
  isAuth: false,
  setIsAuth: () => {},
  logout: () => {},
  isCollapsed: false,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setIsCollapsed: (isCollapsed: boolean) => {},
});

export const useAppContext = () => {
  return useContext(AppContext);
};
