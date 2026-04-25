export const isTokenExpired = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));

    const exp = payload.exp; // thời gian hết hạn (seconds)
    const now = Math.floor(Date.now() / 1000);

    return exp < now;
  } catch (error: any) {
    console.error(error);
    return true; // token lỗi => coi như hết hạn
  }
};

const isBrowser = typeof window !== "undefined";
// Lấy accessToken từ localStorage (chỉ thực hiện trên client)
export const getAccessTokenFromLocalStorage = () =>
  isBrowser ? localStorage.getItem("accessToken") : null;

// Lấy refreshToken từ localStorage (chỉ thực hiện trên client)
export const getRefreshTokenFromLocalStorage = () =>
  isBrowser ? localStorage.getItem("refreshToken") : null;

// Lưu accessToken vào localStorage (chỉ thực hiện trên client)
export const setAccessTokenToLocalStorage = (value: string) =>
  isBrowser && localStorage.setItem("accessToken", value);

// Lưu refreshToken vào localStorage (chỉ thực hiện trên client)
export const setRefreshTokenToLocalStorage = (value: string) =>
  isBrowser && localStorage.setItem("refreshToken", value);

// Xóa accessToken và refreshToken khỏi localStorage (chỉ thực hiện trên client)
export const removeTokensFromLocalStorage = () => {
  if (isBrowser) localStorage.removeItem("accessToken");
  if (isBrowser) localStorage.removeItem("refreshToken");
};
