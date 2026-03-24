import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import type { PrivateNavItem } from "../components/PrivateLayout";

export function usePrivateNavItems(): PrivateNavItem[] {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return [
    {
      key: "dashboard",
      label: "Dashboard",
      onClick: () => navigate("/dashboard"),
    },
    {
      key: "logout",
      label: "Logout",
      onClick: () => {
        logout();
        navigate("/", { replace: true });
      },
      isLogout: true,
    },
  ];
}
