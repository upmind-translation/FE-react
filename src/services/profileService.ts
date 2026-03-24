import axios from "axios";
import { getApiBaseUrl } from "./apiConfig";

type RawProfileResponse = {
  id: string;
  email: string;
  token: string;
  alreadyCLaim: boolean;
  balance: number;
  createdAt: string;
};

export type ProfileResponse = {
  id: string;
  email: string;
  token: string;
  alreadyClaim: boolean;
  balance: number;
  createdAt: string;
};

export async function fetchProfile(token: string): Promise<ProfileResponse> {
  const baseUrl = getApiBaseUrl();
  const { data } = await axios.get<RawProfileResponse>(`${baseUrl}/app/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return {
    id: data.id,
    email: data.email,
    token: data.token,
    alreadyClaim: data.alreadyCLaim,
    balance: data.balance,
    createdAt: data.createdAt,
  };
}

export async function claimFreeBalance(token: string) {
  const baseUrl = getApiBaseUrl();
  await axios.get(`${baseUrl}/app/claim-free-balance`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function generateToken(token: string) {
  const baseUrl = getApiBaseUrl();
  await axios.get(`${baseUrl}/app/generate-token`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
