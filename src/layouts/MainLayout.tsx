import { Outlet, useNavigate } from "react-router-dom";
import UserCappsoule from "../components/UserCappsoule";
import { useAuth } from "../hooks/useAuth";
import Logo from "../assets/logos/Logo.png";

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate()
  const handleLogoClick = () => () => {
    navigate("/");
  }
  return (
    <div>
      <div>
        <div className="flex justify-between items-center bg-white z-100 sticky top-0 px-4 shadow-md ">
          <div className="flex items-center space-x-4 py-3 select-none cursor-pointer hover:opacity-75" onClick={handleLogoClick()}>
            <img
              src={Logo}
              alt="Logo"
              className="h-12 w-auto mr-auto"
            />
            <h2 className="text-lg font-bold text-brand-500">StoreIt4Me</h2>
          </div>
          <UserCappsoule onLogout={logout} user={user} />
        </div>
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
