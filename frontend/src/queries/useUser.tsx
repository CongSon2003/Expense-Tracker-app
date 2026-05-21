import { useMutation, useQuery } from "@tanstack/react-query";
import { userApiRequest } from "../apiRequests/user";
// kiểu dữ liệu trả về từ API

// custom hook
export const useLoginMutation = () => {
  return useMutation({
    mutationFn: userApiRequest.login,
  });
};
export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: userApiRequest.register,
  });
};
export const useUserMeQuery = () => {
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: () =>
      userApiRequest.getMe().then((value) => {
        return value.data;
      }),
  });
};

// export const useLogoutMutation = () => {
//   return useMutation({
//     mutationFn: authApiRequest.logout,
//   });
// };
