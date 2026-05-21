import { useQuery } from "@tanstack/react-query";
import { categoryApiRequest } from "../apiRequests/category";
// kiểu dữ liệu trả về từ API

export const useCategoryQuery = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () =>
      categoryApiRequest.getCategories().then((value) => {
        return value.data;
      }),
  });
};
