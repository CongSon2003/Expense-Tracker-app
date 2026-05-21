export const ROUTES = {
  HOME: "/",
  INCOME: "/income",
  EXPENSE: "/expense",
  LOGIN: "/login",
  REGISTER: "/register",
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

export const capitalizeFirstLetter = (str: string) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};

console.log(capitalizeFirstLetter("javascript")); // Kết quả: Javascript
