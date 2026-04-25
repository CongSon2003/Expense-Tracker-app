import { navbarStyles } from "@/assets/dummyStyles";
import imgLogo from "../assets/logo2.png";
import { ChevronDown, LogOut, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserMeQuery } from "@/queries/useUser";
import { removeTokensFromLocalStorage } from "@/lib/jwt";
const NavBar = () => {
  const [isOpenDropMenu, setIsOpenDropMenu] = useState<boolean>(false);
  const navigate = useNavigate();
  const { data: user } = useUserMeQuery();
  const menuRef = useRef<HTMLDivElement | null>(null);
  console.log(user);
  const handlerLogout = () => {
    setIsOpenDropMenu(false);
    removeTokensFromLocalStorage();
    navigate("/login");
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current) return;

      // nếu click KHÔNG nằm trong menu → đóng
      if (!menuRef.current.contains(event.target as Node)) {
        setIsOpenDropMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <header className={navbarStyles.header}>
      <div className={navbarStyles.container}>
        <div className={navbarStyles.logoContainer}>
          <div className={navbarStyles.logoImage}>
            <img src={imgLogo} alt="logo" />
          </div>
          <span className={navbarStyles.logoText}>Expense Tracker</span>
        </div>
        {user && (
          <div className={navbarStyles.userContainer} ref={menuRef}>
            <button
              onClick={() => setIsOpenDropMenu((prev) => !prev)}
              className={navbarStyles.userButton}
            >
              <div className={navbarStyles.userAvatar}>
                <img src={imgLogo} alt="userAvatar" />
              </div>
              <div className={navbarStyles.userTextContainer}>
                <p className={navbarStyles.userName}>{user.name || "..."}</p>
                <p className={navbarStyles.userEmail}>{user.email || "..."}</p>
              </div>
              <ChevronDown
                className={navbarStyles.chevronIcon(isOpenDropMenu)}
              />
            </button>

            {/* dropMenu */}
            {isOpenDropMenu && (
              <div className={navbarStyles.dropdownMenu}>
                <div className={navbarStyles.dropdownHeader}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={navbarStyles.dropdownAvatar}>
                      <img src={imgLogo} alt="userAvatar" />
                    </div>
                    <div>
                      <p className={navbarStyles.dropdownName}>
                        {user.name || "..."}
                      </p>
                      <p className={navbarStyles.dropdownEmail}>
                        {user.email || "..."}
                      </p>
                    </div>
                  </div>
                  <div className={navbarStyles.menuItemBorder}>
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setIsOpenDropMenu(false);
                      }}
                      className={navbarStyles.menuItem}
                    >
                      <User className="w-4 h-4" />
                      <span>My profile</span>
                    </button>
                  </div>
                  <div className={navbarStyles.menuItemBorder}>
                    <button
                      onClick={handlerLogout}
                      className={navbarStyles.logoutButton}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
