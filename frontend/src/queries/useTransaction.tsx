import { transactionApiRequest } from "@/apiRequests/transaction";
import { useQuery } from "@tanstack/react-query";
// kiểu dữ liệu trả về từ API

export const useTransactionQuery = () => {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: () =>
      transactionApiRequest.getTransactions().then((value) => {
        return value.data;
      }),
  });
};

export const useExpenseOverviewQuery = (range: string) => {
  return useQuery({
    queryKey: ["expenseOverview", range],
    queryFn: () =>
      transactionApiRequest.getExpenseOverView(range).then((value) => {
        return value.data;
      }),
  });
};

export const useIncomeOverviewQuery = (range: string) => {
  return useQuery({
    queryKey: ["incomeOverview", range],
    queryFn: () =>
      transactionApiRequest.getIncomeOverView(range).then((value) => {
        return value.data;
      }),
  });
};

export const useExpenseByCategory = (range: string) => {
  return useQuery({
    queryKey: ["expenseByCategory", range],
    queryFn: () =>
      transactionApiRequest.getExpenseByCategory(range).then((value) => {
        return value.data;
      }),
  });
};
