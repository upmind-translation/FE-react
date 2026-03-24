import { useMutation } from "@tanstack/react-query";
import { login, type AuthPayload } from "../services/authService";

export function useLoginMutation() {
  return useMutation({
    mutationFn: (payload: AuthPayload) => login(payload),
  });
}
