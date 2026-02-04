import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export const useAuth = () => {
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔐 Check auth via cookie
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get("/user/me");
        //  console.log(data);
        setUser(data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // 🔑 Login
  const login = async (credentials) => {
    const { data } = await api.post("/user/login", credentials);
    // console.log("data: ", data.user);

    setUser(data.user);
    navigate("/dashboard");
  };

  // 🚪 Logout
  const logout = async () => {
    await api.post("/user/logout");
    setUser(null);
    navigate("/login");
  };

  return { user, login, logout, loading };
};
