import { api } from "@/lib/axios";
import type { AuthResponse } from "@/types/types";

interface LoginValues {
  email: string;
  password: string;
}

interface RegisterValues extends LoginValues {
  fullName: string;
}

export const login = async (values: LoginValues) => {
  const { data } = await api.post<AuthResponse>("/auth/login", values);
  return data;
};

export const register = async (values: RegisterValues) => {
  const { data } = await api.post<AuthResponse>("/auth/register", values);
  return data;
};
