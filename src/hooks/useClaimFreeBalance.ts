import { useMutation, useQueryClient } from "@tanstack/react-query";
import { claimFreeBalance } from "../services/profileService";
import { PROFILE_QUERY_KEY } from "./useProfileQuery";
import { useAuth } from "./useAuth";

export function useClaimFreeBalance() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!token) {
        throw new Error("Token tidak tersedia");
      }
      await claimFreeBalance(token);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROFILE_QUERY_KEY });
    },
  });
}
