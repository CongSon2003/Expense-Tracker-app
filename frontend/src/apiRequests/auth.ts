// import type {
//   LoginBodyType,
//   LoginResType,
//   UserResType,
// } from "@/validationsSchema/auth.schema";
// import axios from "../axios";

// export const authApiRequest = {
//   login: async (body: LoginBodyType): Promise<LoginResType> => {
//     const res = await axios.post<LoginResType>("/api/user/login", body);
//     return res.data; // 👈 vì interceptor đã return data
//   },
//   getMe: async () => {
//     const res = await axios.get<UserResType>("/user/me");
//     return res.data;
//   },
// };
