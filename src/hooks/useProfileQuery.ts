import { useQuery } from "@tanstack/react-query";
import { fetchProfile } from "../services/profileService";
import { useAuth } from "./useAuth";

export const PROFILE_QUERY_KEY = ["profile"] as const;

export function useProfileQuery() {
  const { token } = useAuth();

  return useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: () => {
      if (!token) {
        throw new Error("Token tidak tersedia");
      }
      return fetchProfile(token);
    },
    enabled: Boolean(token),
  });
}
