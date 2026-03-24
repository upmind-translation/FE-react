import axios from "axios";
import { getApiBaseUrl } from "./apiConfig";

export type AuthResponse = {
  success: boolean;
  token?: string;
  message?: string;
};

export type AuthPayload = {
  email: string;
  password: string;
};

export async function login(payload: AuthPayload) {
  const baseUrl = getApiBaseUrl();
  const { data } = await axios.post<AuthResponse>(`${baseUrl}/auth/login`, payload, {
    headers: { "Content-Type": "application/json" },
  });

  if (!data.success || !data.token) {
    throw new Error(data.message ?? "Username atau password salah");
  }

  return data.token;
}

export async function register(payload: AuthPayload) {
  const baseUrl = getApiBaseUrl();
  const { data } = await axios.post<AuthResponse>(`${baseUrl}/auth/register`, payload, {
    headers: { "Content-Type": "application/json" },
  });

  if (!data.success) {
    throw new Error(data.message ?? "Registrasi gagal, coba lagi.");
  }
}
