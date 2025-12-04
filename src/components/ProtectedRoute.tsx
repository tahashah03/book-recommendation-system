import { Navigate } from "react-router-dom";
import { type ReactNode, type FC } from "react";
import { StorageKeys } from "../constants/storage";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated =
    localStorage.getItem(StorageKeys.IS_AUTHENTICATED) === "true" ||
    sessionStorage.getItem(StorageKeys.IS_AUTHENTICATED) === "true";

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
