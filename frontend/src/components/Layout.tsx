/* eslint-disable @typescript-eslint/no-unused-vars */
import { styles } from "@/assets/dummyStyles";
import NavBar from "./Navbar";
import Sidebar from "./Sidebar";
import { useContext, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Car,
  CreditCard,
  DollarSign,
  Gift,
  Home,
  PiggyBank,
  ShoppingCart,
  Utensils,
  Zap,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import axiosInstance from "@/axios";
import { Outlet } from "react-router-dom";
import { useAppContext } from "./app-context";

const CATEGORY_ICONS = {
  Food: <Utensils className="w-4 h-4" />,
  Housing: <Home className="w-4 h-4" />,
  Transport: <Car className="w-4 h-4" />,
  Shopping: <ShoppingCart className="w-4 h-4" />,
  Entertainment: <Gift className="w-4 h-4" />,
  Utilities: <Zap className="w-4 h-4" />,
  Healthcare: <Activity className="w-4 h-4" />,
  Salary: <ArrowUp className="w-4 h-4" />,
  Freelance: <CreditCard className="w-4 h-4" />,
  Savings: <PiggyBank className="w-4 h-4" />,
};

// Lọc giao dịch theo khung thời gian
const filterTransactions = (transactions: any, frame: string) => {
  const now = new Date();

  const today = new Date(now);
  today.setHours(0, 0, 0, 0); // Đặt giờ về 0 để so sánh chỉ dựa trên ngày

  return transactions.filter((t: any) => {
    const d = new Date(t.date);
    if (isNaN(d.getTime())) return false;

    switch (frame) {
      case "daily":
        return d >= today;

      case "weekly": {
        /* Note: Nấy thứ 2 đầu tuần bằng cách nấy ngày trong tháng - thứ trong tuần này + 1 */
        const startOfWeek = new Date(today);
        const day = startOfWeek.getDay() || 7;
        startOfWeek.setDate(startOfWeek.getDate() - day + 1);
        return d >= startOfWeek;
      }

      case "monthly":
        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear()
        );

      default:
        return true;
    }
  });
};
export default function Layout() {
  const [isLoading, setIsLoading] = useState(false);
  const [transitions, setTransisions] = useState([]);
  const [timeFrame, setTimeFrame] = useState("daily");
  const [showAllTransaction, setShowAllTransaction] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // fetch api transation
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        setIsLoading(true);
        const res = await axiosInstance
          .get("http://localhost:4000/api/transaction")
          .then((values) => {
            return values.data;
          });

        setTransisions(res.data);
        setLastUpdated(new Date());
        console.log(res);
      } catch (error) {
        console.error("failed to fetch transaction");
      }
    };
    fetchTransaction();
  }, []);

  const filteredTransactions = useMemo(() => {
    return filterTransactions(transitions, timeFrame);
  }, [transitions, timeFrame]);

  console.log(filteredTransactions);
  console.log(transitions);
  return (
    <div className={styles.layout.root}>
      <NavBar />
      <Sidebar />
      <Outlet />
    </div>
  );
}
