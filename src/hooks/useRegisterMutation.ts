import { useMutation } from "@tanstack/react-query";
import { register, type AuthPayload } from "../services/authService";

export function useRegisterMutation() {
  return useMutation({
    mutationFn: (payload: AuthPayload) => register(payload),
  });
}
