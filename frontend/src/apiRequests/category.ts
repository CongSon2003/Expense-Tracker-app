import axios from "../axios";

export const categoryApiRequest = {
  getCategories: async () => {
    const res = await axios.get("/api/category");
    return res.data;
  },
};
