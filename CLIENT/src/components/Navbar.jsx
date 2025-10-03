import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux-toolkit/slice/authSlice";
import { LiaPowerOffSolid } from "react-icons/lia";
import API from "../api/axiosConfig";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      dispatch(logout());
      navigate("/login");
    }
  };

  const capitalizeFirst = (str = "") =>
    str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  return (
    <>
      {/* Fixed Navbar */}
      <div className="navbar fixed top-0 left-0 w-full bg-black/80 text-white px-6 z-50 shadow-md backdrop-blur-3xl">
        {/* Logo */}
        <div className="navbar-start">
          <a className="font-bold text-3xl">
            OpinIQ
            <span className="text-sm font-light tracking-tight block text-amber-200">
              Feedback Analyzer
            </span>
          </a>
        </div>

        {/* Mobile menu */}
        {user && (
          <div className="navbar-end lg:hidden">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-gray-700 rounded-box w-52"
              >
                <li>
                  <span>
                    {user?.userName || "User"} (
                    {capitalizeFirst(user?.role) || "Role"})
                  </span>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="btn btn-error btn-circle p-2 w-full flex justify-center "
                  >
                    <LiaPowerOffSolid className="w-5 h-5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Desktop menu */}
        {user && (
          <div className="navbar-end hidden lg:flex items-center space-x-4">
            <span>
              {user?.userName || "User"} (
              {capitalizeFirst(user?.role) || "role"})
            </span>
            <button
              onClick={handleLogout}
              className="btn btn-error btn-circle p-2 flex items-center justify-center"
            >
              <LiaPowerOffSolid className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Spacer to avoid content hiding under fixed navbar */}
      <div className="pt-14"></div>
    </>
  );
}
