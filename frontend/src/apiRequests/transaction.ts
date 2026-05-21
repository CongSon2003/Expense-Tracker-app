import axios from "../axios";

export const transactionApiRequest = {
  getTransactions: async () => {
    const res = await axios.get("/api/transaction");
    return res.data;
  },
  getExpenseOverView: async (range: string) => {
    const res = await axios.get(
      `/api/transaction/getExpenseOverview?range=${range}`,
    );
    return res.data;
  },
  getIncomeOverView: async (range: string) => {
    const res = await axios.get(
      `/api/transaction/getIncomeOverview?range=${range}`,
    );
    return res.data;
  },
  getExpenseByCategory: async (range: string) => {
    const res = await axios.get(
      `/api/transaction/getExpenseByCategory?range=${range}`,
    );
    return res.data;
  },
};
