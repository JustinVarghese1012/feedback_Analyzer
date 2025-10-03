
import API from "../api/axiosConfig";
import { logout, setUser } from "../redux-toolkit/slice/authSlice";


export const refreshAccessToken = async (dispatch) => {
  try {
    const res = await API.post("/auth/refresh"); // sends cookie automatically
    const data = res.data;

    // Restore Redux state
    dispatch(setUser({ user: data.user, accessToken: data.accessToken }));
    return data.accessToken;

  } catch (error) {
    console.error("Failed to refresh token:", error);
    dispatch(logout())
    return null;
  }
};

export const fetchCurrentUser = async (dispatch) => {
  try {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      return null;
    }

    const res = await API.get("/auth/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    dispatch(setUser({ 
      user: res.data.user, 
      accessToken 
    }));
    return res.data.user;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return await refreshAccessToken(dispatch);
  }
};