import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { StorageKeys } from "../constants/storage";

interface LoginData {
  username: string;
  password: string;
  remember?: boolean;
}

export const useAuth = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const isAuthenticated = (): boolean => {
    return (
      localStorage.getItem(StorageKeys.IS_AUTHENTICATED) === "true" ||
      sessionStorage.getItem(StorageKeys.IS_AUTHENTICATED) === "true"
    );
  };

  const login = async (data: LoginData) => {
    setIsLoading(true);

    try {
      const storage = data.remember ? localStorage : sessionStorage;

      storage.setItem(StorageKeys.USERNAME, data.username);
      storage.setItem(StorageKeys.PASSWORD, data.password);
      storage.setItem(StorageKeys.IS_AUTHENTICATED, "true");

      toast.success("Login successful!");
      navigate("/books", { replace: true });
    } catch (error) {
      toast.error("Login failed. Please try again.");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(StorageKeys.USERNAME);
    localStorage.removeItem(StorageKeys.PASSWORD);
    localStorage.removeItem(StorageKeys.IS_AUTHENTICATED);

    sessionStorage.removeItem(StorageKeys.USERNAME);
    sessionStorage.removeItem(StorageKeys.PASSWORD);
    sessionStorage.removeItem(StorageKeys.IS_AUTHENTICATED);

    toast.success("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  return { login, logout, isLoading, isAuthenticated };
};
