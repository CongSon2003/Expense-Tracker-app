import z from "zod";

export const loginBodySchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z
    .string()
    .min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" })
    .max(100, {
      message: "Mật khẩu không được quá 100 ký tự",
    }),
});

// Tự động sinh TypeScript type từ schema
/*
  Tương ứng với : 
  type LoginBodyType = {
    email: string
    password: string
  }
*/
export type LoginBodyType = z.TypeOf<typeof loginBodySchema>;

export const registerBodySchema = z
  .object({
    name: z.string().min(1, { message: "Tên là bắt buộc" }),
    email: z.string().email({ message: "Email không hợp lệ" }),
    password: z
      .string()
      .min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" })
      .max(100, {
        message: "Mật khẩu không được quá 100 ký tự",
      }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
  });
export type RegisterBodyType = z.TypeOf<typeof registerBodySchema>;
export type RegisterResType = z.TypeOf<typeof LoginResponse>;
export const LoginResponse = z.object({
  message: z.string(),
  data: z.object({
    name: z.string(),
    email: z.string(),
    _id: z.number(),
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
});

export type LoginResType = z.TypeOf<typeof LoginResponse>;

export const LogoutBody = z
  .object({
    refreshToken: z.string(),
  })
  .strict();

export type LogoutBodyType = z.TypeOf<typeof LogoutBody>;

export const UserSchema = z.object({
  _id: z.number(),
  name: z.string(),
  email: z.string(),
  avatar: z.string().nullable().optional(),
});

export const UserResponse = z
  .object({
    data: UserSchema,
    message: z.string(),
  })
  .strict();

export type UserResType = z.TypeOf<typeof UserResponse>;

export const RefreshTokenBody = z
  .object({
    refreshToken: z.string(),
  })
  .strict();
export type RefreshTokenBodyType = z.TypeOf<typeof RefreshTokenBody>;

export const RefreshTokenRes = z.object({
  data: z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
  message: z.string(),
});

export type RefreshTokenResType = z.TypeOf<typeof RefreshTokenRes>;
