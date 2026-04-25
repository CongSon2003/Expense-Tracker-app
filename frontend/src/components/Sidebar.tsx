import { cn, sidebarStyles } from "@/assets/dummyStyles";
import {
  ArrowLeftRight,
  ChartColumn,
  HelpCircle,
  Home,
  LogOut,
  Menu,
  PiggyBank,
  Tags,
  User,
  Wallet,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useAppContext } from "./app-context";

const MENU_ITEMS = [
  { text: "Dashboard", path: "/", icon: <Home size={20} /> },
  {
    text: "Giao dịch",
    path: "/transaction",
    icon: <ArrowLeftRight size={20} />,
  },
  {
    text: "Danh mục",
    path: "/category",
    icon: <Tags size={20} />,
  },
  {
    text: "Ví",
    path: "/wallets",
    icon: <Wallet size={20} />,
  },
  // { text: "Thu nhập", path: "/income", icon: <ArrowUp size={20} /> },
  // { text: "Chi tiêu", path: "/expense", icon: <ArrowDown size={20} /> },/
  { text: "Ngân sách", path: "/budget", icon: <PiggyBank size={20} /> },
  { text: "Thông kê", path: "/stats", icon: <ChartColumn size={20} /> },
  { text: "Trang cá nhân", path: "/profile", icon: <User size={20} /> },
];

// Added an interface for user props
interface SidebarProps {
  user?: {
    name: string;
    email: string;
    initials: string;
  };
}

const Sidebar = ({
  user = { name: "Công Sơn", email: "sonchuan1@gmail.com", initials: "S" },
}: SidebarProps) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [activeHover, setActiveHover] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const { isCollapsed, setIsCollapsed } = useAppContext();
  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  console.log(isCollapsed, "isCollapsed");
  const sidebarRef = useRef(null);
  const handleLogout = () => {
    // Example logout logic
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  // Fixed the 'any' type here
  const renderMenuItem = ({
    text,
    path,
    icon,
  }: {
    text: string;
    path: string;
    icon: React.ReactNode;
  }) => {
    const isActive = pathname === path;
    return (
      <motion.li
        key={text}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Link
          to={path}
          className={cn(
            sidebarStyles.menuItem.base,
            isActive
              ? sidebarStyles.menuItem.active
              : sidebarStyles.menuItem.inactive,
            isCollapsed
              ? sidebarStyles.menuItem.collapsed
              : sidebarStyles.menuItem.expanded,
          )}
          onMouseEnter={() => setActiveHover(text)}
          onMouseLeave={() => setActiveHover(null)}
        >
          <span
            className={
              isActive
                ? sidebarStyles.menuIcon.active
                : sidebarStyles.menuIcon.inactive
            }
          >
            {icon}
          </span>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              {text}
            </motion.span>
          )}
          {activeHover === text && !isActive && !isCollapsed && (
            <span className={sidebarStyles.activeIndicator}></span>
          )}
        </Link>
      </motion.li>
    );
  };

  return (
    <>
      <motion.div
        className={sidebarStyles.sidebarContainer.base}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1, width: isCollapsed ? 80 : 256 }}
        transition={{ type: "spring", damping: 25 }}
      >
        <div className={sidebarStyles.sidebarInner.base}>
          <button
            onClick={toggleSidebar}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={sidebarStyles.toggleButton.base}
          >
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: isCollapsed ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {/* SVG Code remains the same */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline
                  points={isCollapsed ? "9 18 15 12 9 6" : "15 18 9 12 15 6"}
                ></polyline>
              </svg>
            </motion.div>
          </button>

          <div
            className={cn(
              sidebarStyles.userProfileContainer.base,
              isCollapsed
                ? sidebarStyles.userProfileContainer.collapsed
                : sidebarStyles.userProfileContainer.expanded,
            )}
          >
            <div
              className={`flex items-center ${isCollapsed && "justify-center"}`}
            >
              <div className={sidebarStyles.userInitials.base}>
                {user.initials}
              </div>
              {!isCollapsed && (
                <motion.div className="ml-3 overflow-hidden">
                  <h2 className="text-sm font-bold text-gray-800 truncate">
                    {user.name}
                  </h2>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </motion.div>
              )}
            </div>
          </div>

          <div className="py-4 overflow-y-auto flex-1">
            <div className={sidebarStyles.menuList.base}>
              <ul>{MENU_ITEMS.map(renderMenuItem)}</ul>
            </div>
          </div>

          <div
            className={cn(
              sidebarStyles.footerContainer.base,
              isCollapsed
                ? sidebarStyles.footerContainer.collapsed
                : sidebarStyles.footerContainer.expanded,
            )}
          >
            <Link
              to={"https://hexagondigitalservices.com/contact"}
              className={cn(
                sidebarStyles.footerLink.base,
                isCollapsed && sidebarStyles.footerLink.collapsed,
              )}
            >
              <HelpCircle size={20} />
              {!isCollapsed && <span>Support</span>}
            </Link>
            <button
              onClick={handleLogout}
              className={cn(
                sidebarStyles.logoutButton.base,
                isCollapsed && sidebarStyles.logoutButton.collapsed,
              )}
            >
              <LogOut size={20} />
              {!isCollapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </motion.div>

      <motion.button
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Open mobile menu"
        className={sidebarStyles.mobileMenuButton}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {mobileOpen ? <X /> : <Menu />}
      </motion.button>
      {/* Dùng để animate khi component bị unmount (biến mất) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-40 "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={"bg-black/30 backdrop-blur-sm absolute inset-0"}
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            ></motion.div>

            {/*Side bar */}
            <motion.div
              ref={sidebarRef}
              className={
                "absolute left-0 top-0 bottom-0 w-4/5 max-w-[350px] bg-white"
              }
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="relative h-full flex flex-col">
                <div className={sidebarStyles.mobileHeader}>
                  <div className={sidebarStyles.mobileUserContainer}>
                    <div className="flex items-center">
                      <div
                        className={cn(
                          sidebarStyles.userInitials.base,
                          "h-12 w-12",
                        )}
                      >
                        {user.initials}
                      </div>
                      <motion.div className="ml-3 overflow-hidden">
                        <h2 className="text- font-bold text-gray-800 truncate">
                          {user.name}
                        </h2>
                        <p className="text-sm text-gray-500 truncate">
                          {user.email}
                        </p>
                      </motion.div>
                    </div>
                    <motion.button
                      onClick={() => setMobileOpen(false)}
                      className="absolute top-25 right-5 cursor-pointer hover:bg-red-100 rounded-2xl"
                      whileHover={{ scale: 1.3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X />
                    </motion.button>
                  </div>
                </div>
                <div className="py-4 overflow-y-auto flex-1">
                  <div className={sidebarStyles.mobileMenuList}>
                    <ul>
                      {MENU_ITEMS.map((item, index) => {
                        const isActive = pathname === item.path;
                        return (
                          <motion.li key={index} whileTap={{ scale: 0.98 }}>
                            <Link
                              to={item.path}
                              className={cn(
                                sidebarStyles.mobileMenuItem.base,
                                "cursor-pointer",
                                isActive
                                  ? sidebarStyles.mobileMenuItem.active
                                  : sidebarStyles.mobileMenuItem.inactive,
                              )}
                            >
                              {item.icon}
                              {item.text}
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
                <div className={cn(sidebarStyles.mobileFooter)}>
                  <Link
                    to={"https://hexagondigitalservices.com/contact"}
                    className={cn(sidebarStyles.mobileFooterLink)}
                  >
                    <HelpCircle size={20} />
                    {!isCollapsed && <span>Support</span>}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className={cn(sidebarStyles.mobileLogoutButton)}
                  >
                    <LogOut size={20} />
                    {!isCollapsed && <span>Logout</span>}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
