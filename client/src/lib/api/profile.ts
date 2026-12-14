import { api } from "@/lib/axios";
import type { User } from "@/types/types";

export const updateProfile = async (values: Pick<User, "fullName">) => {
  const { data } = await api.patch<{ user: User }>("/profile", values);
  return data.user;
};
