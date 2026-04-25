import { styles } from "@/assets/dummyStyles";
import { useAppContext } from "@/components/app-context";
import { formatCurrency } from "@/lib/utils";
import { ArrowDown, ArrowUp, DollarSign, PiggyBank } from "lucide-react";

export default function Dashboard() {
  const { isCollapsed } = useAppContext();
  return (
    <div
      className={`p-4 lobster-regular pt-6 transition-all duration-300 ${isCollapsed ? "lg:ml-20" : "lg:ml-64"}`}
    >
      <div className={styles.header.container}>
        <div>
          <h1 className={styles.header.title}>Dashboard</h1>
          <p className={styles.header.subtitle}>Welcome back</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6">
        <div className="bg-white rounded-2xl shadow-sm p-5 border-gray-100">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span>Tổng số dư</span>
              <span className={"text-2xl font-bold text-gray-800 mt-1"}>
                {formatCurrency(10000)}
              </span>
            </div>
            <span className={styles.statCards.iconContainer("green")}>
              <DollarSign className={styles.statCards.icon("green")} />
            </span>
          </div>
          <span className={styles.statCards.cardFooter}>
            +<span>$0</span> this month
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 border-gray-100">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span>Thu nhập hàng tháng</span>
              <span className={"text-2xl font-bold text-gray-800 mt-1"}>
                {formatCurrency(10000)}
              </span>
            </div>
            <span className={styles.statCards.iconContainer("green")}>
              <ArrowUp className={styles.statCards.icon("green")} />
            </span>
          </div>
          <span className={styles.statCards.cardFooter}>
            +<span>$0</span> this month
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 border-gray-100">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span>Chi phí hàng tháng</span>
              <span className={"text-2xl font-bold text-gray-800 mt-1"}>
                {formatCurrency(10000)}
              </span>
            </div>
            <span className={styles.statCards.iconContainer("red")}>
              <ArrowDown className={styles.statCards.icon("red")} />
            </span>
          </div>
          <span className={styles.statCards.cardFooter}>
            +<span>$0</span> this month
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 border-gray-100">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span>Tỷ lệ tiết kiệm</span>
              <span className={"text-2xl font-bold text-gray-800 mt-1"}>
                {formatCurrency(10000)}
              </span>
            </div>
            <span className={styles.statCards.iconContainer("blue")}>
              <PiggyBank className={styles.statCards.icon("blue")} />
            </span>
          </div>
          <span className={styles.statCards.cardFooter}>
            +<span>$0</span> this month
          </span>
        </div>
      </div>
    </div>
  );
}
