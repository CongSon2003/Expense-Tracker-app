export const ROUTES = {
  HOME: "/",
  INCOME: "/income",
  EXPENSE: "/expense",
  LOGIN: "/login",
  SIGNUP: "/signup",
};

export const TypeTransaction = {
  INCOME: "income",
  EXPENSE: "expense",
} as const;

export type TypeTransaction =
  (typeof TypeTransaction)[keyof typeof TypeTransaction];

export const formatCurrency = (number: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(number);
};
