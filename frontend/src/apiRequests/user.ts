import type {
  LoginBodyType,
  LoginResType,
  RegisterBodyType,
  UserResType,
} from "@/validationsSchema/auth.schema";
import axios from "../axios";

export const userApiRequest = {
  login: async (body: LoginBodyType): Promise<LoginResType> => {
    const res = await axios.post<LoginResType>("/api/user/login", body);
    return res.data; // 👈 vì interceptor đã return data
  },
  register: async (
    body: Omit<RegisterBodyType, "confirmPassword">,
  ): Promise<LoginResType> => {
    const res = await axios.post<LoginResType>("/api/user/create", body);
    return res.data;
  },
  getMe: async () => {
    const res = await axios.get<UserResType>("/api/user/me");
    return res.data;
  },
};
