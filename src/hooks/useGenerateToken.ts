import { useMutation, useQueryClient } from "@tanstack/react-query";
import { generateToken } from "../services/profileService";
import { PROFILE_QUERY_KEY } from "./useProfileQuery";
import { useAuth } from "./useAuth";

export function useGenerateToken() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!token) {
        throw new Error("Token tidak tersedia");
      }
      await generateToken(token);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEY });
    },
  });
}
