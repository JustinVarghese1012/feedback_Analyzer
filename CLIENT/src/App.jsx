import { Navigate, Route, Routes } from "react-router-dom";
<<<<<<< HEAD

=======
>>>>>>> e7f5060 (final commit)
import Login from "./pages/Login";
import Register from "./pages/Register";
import FeedbackForm from "./components/FeedbackForm";
import AdminDashboard from "./components/AdminDashboard";
import { Toaster } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { fetchCurrentUser } from "./utils/refreshToken";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

export default function App() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const accessToken = localStorage.getItem("accessToken");

      if (accessToken) {
        await fetchCurrentUser(dispatch);
      }

      setLoading(false);
    };

    initAuth();
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="loading loading-spinner loading-lg"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Toaster position="bottom-center" reverseOrder={false} />
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to={user?.role === "admin" ? "/admin" : "/feedback"} />
            ) : (
              <Login />
            )
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to={user?.role === "admin" ? "/admin" : "/feedback"} />
            ) : (
              <Register />
            )
          }
        />

        {/* Admin routes */}
        <Route
          element={
            user?.role === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to={user?.role === "user" ? "/feedback" : "/login"} />
            )
          }
        >
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* User routes */}
        <Route
          element={
            user?.role === "user" ? (
              <UserLayout />
            ) : (
              <Navigate to={user?.role === "admin" ? "/admin" : "/login"} />
            )
          }
        >
          <Route path="/feedback" element={<FeedbackForm />} />
        </Route>

        {/* Fallback */}
        <Route
          path="*"
          element={
            <Navigate
              to={
                user?.role === "admin"
                  ? "/admin"
                  : user?.role === "user"
                  ? "/feedback"
                  : "/login"
              }
            />
          }
        />
      </Routes>
    </>
  );
}
