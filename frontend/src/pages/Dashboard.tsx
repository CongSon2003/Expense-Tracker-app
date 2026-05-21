import { styles } from "@/assets/dummyStyles";
import { useAppContext } from "@/components/app-context";
import { capitalizeFirstLetter, formatCurrency } from "@/lib/utils";
import {
  useExpenseByCategory,
  useExpenseOverviewQuery,
  useIncomeOverviewQuery,
  useTransactionQuery,
} from "@/queries/useTransaction";
import {
  ActivityIcon,
  ArrowDown,
  ArrowUp,
  Car,
  ChartPie,
  CircleMinus,
  CirclePlus,
  Clock,
  CreditCard,
  DollarSign,
  Gift,
  HelpCircle,
  Home,
  Info,
  MoveDown,
  MoveUp,
  PiggyBank,
  ShoppingCart,
  Utensils,
  Zap,
} from "lucide-react";
import { useState } from "react";
// 1. Tạo một object map từ string sang Component
const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Utensils: Utensils,
  Home: Home,
  Car: Car,
  ShoppingCart: ShoppingCart,
  Gift: Gift,
  Zap: Zap,
  Activity: ActivityIcon,
  ArrowUp: ArrowUp,
  CreditCard: CreditCard,
  PiggyBank: PiggyBank,
};

export default function Dashboard() {
  const { isCollapsed } = useAppContext();
  const { data: transactionsData } = useTransactionQuery();
  const [onAllTransactions, setOnAllTransactions] = useState(false);
  const { data: expenseOverviewData } = useExpenseOverviewQuery("yearly");
  const { data: incomeOverviewData } = useIncomeOverviewQuery("yearly");
  const { data: expenseByCategoryData } = useExpenseByCategory("yearly");
  const displayedTransactions = onAllTransactions
    ? transactionsData
    : transactionsData?.slice(0, 4) || [];

  const funGetDayMonthYear = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  console.log(expenseByCategoryData);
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="col-span-2 border">h1</div>
        <div className="col-span-1 flex flex-col gap-5">
          <div className="bg-white rounded-2xl shadow-sm border-gray-100">
            <div className="mb-3">
              <h3 className="flex item-center text-xl font-bold p-5">
                <Clock className="text-blue-400 mt-[3px] mr-3" />
                <span>Các giao dịch gần đây</span>
              </h3>
              <p className="flex items-center mx-5 text-[12px] text-gray-500 mt-1 p-1 bg-blue-50 rounded-lg">
                <Info className="w-4 h-4 text-blue-400 inline-block mr-1" />
                <span>
                  Các giao dịch được sắp xếp theo ngày (mới nhất trước).
                </span>
              </p>
            </div>
            <div className="mb-3">
              <div className="px-2 flex flex-col gap-3">
                {displayedTransactions.length > 0 ? (
                  displayedTransactions.map(
                    (transaction: any, index: number) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-4 border rounded-xl border-gray-200"
                      >
                        <div>
                          <p className="font-medium truncate w-25">
                            {transaction.description}
                          </p>
                          <p className="text-sm text-gray-500">
                            {funGetDayMonthYear(transaction.date)}
                            {" - "}
                            {capitalizeFirstLetter(transaction?.category?.name)}
                          </p>
                        </div>
                        <span
                          className={`font-bold ${transaction.amount > 0 ? "text-green-500" : "text-red-500"}`}
                        >
                          {formatCurrency(transaction.amount)}
                        </span>
                      </div>
                    ),
                  )
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    Không có giao dịch nào.
                  </p>
                )}
              </div>
            </div>
            <div className="w-full border-t border-gray-200 h-18 flex items-center px-4">
              <button
                onClick={() => setOnAllTransactions(!onAllTransactions)}
                className="hover:bg-green-50 h-[40px] py-4 flex items-center rounded-xl cursor-pointer justify-center text-green-500 w-full font-semibold"
              >
                {onAllTransactions ? (
                  <p className="flex items-center">
                    <MoveUp size={20} className="mr-3" /> Thu gọn
                  </p>
                ) : (
                  <p className="flex items-center">
                    <MoveDown size={20} className="mr-3" /> Xem tất cả giao dịch{" "}
                    ({transactionsData?.length || 0})
                  </p>
                )}
              </button>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border-gray-100 p-5">
            <div className="mb-5">
              <h3 className="flex item-center text-xl font-bold">
                <ChartPie className="text-cyan-500 mt-[3px] mr-3" />
                <span>Chi tiêu theo danh mục</span>
              </h3>
            </div>
            <div className="mb-5">
              <div className="flex flex-col gap-3">
                {expenseByCategoryData?.length > 0 ? (
                  expenseByCategoryData?.map((category: any, index: number) => {
                    const IconComponent =
                      IconMap[category?.categoryIcon] || HelpCircle;
                    return (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-md">
                            <IconComponent className="h-5 w-5 " />
                          </div>
                          <p className="font-medium text-gray-700">
                            {category.categoryName}
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold">
                            {formatCurrency(category.totalAmount)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    Không có danh mục chi tiêu.
                  </p>
                )}
              </div>
            </div>
            <div className="border-t border-gray-200 h-20 mb-3">
              <div className="grid grid-cols-2 gap-3 w-full mt-5">
                <div className="col-span-1 border-gray-100 border rounded-xl p-3 bg-[#dbfce7]">
                  <p className="flex items-center">
                    <CirclePlus size={15} color="green" className="mr-1" />
                    Tổng thu nhập
                  </p>
                  <span className="font-semibold">
                    {formatCurrency(incomeOverviewData?.totalIncome || 0)}
                  </span>
                </div>
                <div className="col-span-1 border-gray-100 border rounded-xl p-3 bg-red-100">
                  <p className="flex items-center">
                    <CircleMinus size={15} className="mr-1 text-red-400" />
                    Tổng chi tiêu
                  </p>
                  <span className="font-semibold">
                    {formatCurrency(expenseOverviewData?.totalExpense || 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
