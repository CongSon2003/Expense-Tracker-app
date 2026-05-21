/* eslint-disable @typescript-eslint/no-unused-vars */
import { styles } from "@/assets/dummyStyles";
import axiosInstance from "@/axios";
import { useAppContext } from "@/components/app-context";
import { formatCurrency, TypeTransaction } from "@/lib/utils";
import {
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
  getFilteredRowModel,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowDownCircle,
  ArrowUp,
  ArrowUpCircle,
  DollarSign,
  PiggyBank,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AutoPagination from "./Pagination";

export type TransactionItem = {
  id: string;
  amount: number;
  type: TypeTransaction;
  description: string;
  date: string;
  category?: {
    name: string;
    icon?: string;
    color?: string;
  };
  wallet?: {
    name: string;
  };
};

const columns: ColumnDef<TransactionItem>[] = [
  {
    accessorKey: "STT",
    header: "#",
    cell: ({ row }) => {
      return row.index + 1;
    },
  },
  {
    accessorKey: "date",
    header: "Ngày",
    cell: ({ row }) => {
      const date = new Date(row.getValue<string>("date"));
      return date.toLocaleDateString("vi-VN");
    },
  },
  {
    accessorKey: "description",
    header: "Mô tả",
    cell: ({ row }) => (
      <div className="font-medium text-gray-800 max-w-57 truncate">
        {row.getValue("description")}
      </div>
    ),
  },
  {
    accessorKey: "category",
    header: "Danh mục",
    cell: ({ row }) => {
      const category = row.original.category;
      const type = row.original.type;
      return (
        <div className="flex items-center gap-2">
          <div>
            <span className="capitalize">{category?.name || "Không rõ"}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "type",
    header: "Loại",
    cell: ({ row }) => {
      const type = row.original.type;
      return (
        <div className="flex items-center gap-2">
          <div
            className={`p-2 ${type === "income" ? "text-green-600 bg-[#f1fdfb]" : "text-red-500 bg-red-100"}  rounded-md`}
          >
            <span className="">{type || "Không rõ"}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "wallet",
    header: "Ví",
    cell: ({ row }) => {
      const wallet = row.original.wallet;
      return (
        <div className="flex items-center gap-2">
          <span>{wallet?.name || "Không rõ"}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "amount",
    header: "Số tiền",
    cell: ({ row }) => {
      const amount = row.getValue<number>("amount");
      const type = row.original.type;

      return (
        <span
          className={`font-semibold ${
            type === "income" ? "text-green-600" : "text-red-600"
          }`}
        >
          {type === "income" ? "+" : "-"}
          {formatCurrency(amount)}
        </span>
      );
    },
  },

  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => {
      const item = row.original;

      return (
        <div className="flex gap-2">
          <button
            className="text-blue-500 hover:underline"
            onClick={() => console.log("edit", item)}
          >
            Sửa
          </button>
          <button
            className="text-red-500 hover:underline"
            onClick={() => console.log("delete", item)}
          >
            Xoá
          </button>
        </div>
      );
    },
  },
];

function AddTransactionModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [form, setForm] = useState({
    amount: "",
    description: "",
    type: "expense",
    categoryId: "",
    walletId: "",
    date: new Date().toLocaleDateString("sv-SE"),
  });

  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("");
  if (!open) return null;

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axiosInstance.post("/api/transaction", {
        ...form,
        amount: Number(form.amount),
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* modal */}
      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 ">
        {/* header */}
        <div className="flex justify-between items-center mb-4 border-b border-gray-200 py-4 relative">
          <h2 className="text-xl font-semibold">Thêm giao dịch mới</h2>
          <button
            onClick={onClose}
            className="text-gray-500 absolute top-0 right-0"
          >
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* TYPE */}
          <div>
            <label className="text-sm text-gray-500 font-semibold">
              Loại giao dịch
            </label>
            <div className="flex gap-3 mt-1 ">
              <button
                type="button"
                onClick={() => {
                  setType("expense");
                  setForm({
                    ...form,
                    type: "expense",
                  });
                }}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-200 transition-colors ${
                  type === "expense"
                    ? "bg-red-50 text-red-700 border-red-200"
                    : "bg-background border-border hover:bg-accent"
                }`}
              >
                <ArrowDownCircle className="size-5" />
                <span>Chi tiêu</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setType("income");
                  setForm({
                    ...form,
                    type: "income",
                  });
                }}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-200 transition-colors ${
                  type === "income"
                    ? "bg-green-50 text-green-700 border-green-200"
                    : "bg-background border-border hover:bg-accent"
                }`}
              >
                <ArrowUpCircle className="size-5" />
                <span>Thu nhập</span>
              </button>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm text-gray-500 font-semibold">Mô tả</label>
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="VD: Ăn trưa, Lương tháng..."
              className="w-full mt-1 p-3 bg-gray-100 rounded-xl outline-none"
            />
          </div>

          {/* AMOUNT */}
          <div>
            <label className="text-sm text-gray-500 font-semibold">
              Số tiền
            </label>
            <div className="relative mt-1">
              <input
                name="amount"
                type="number"
                value={form.amount}
                onChange={handleChange}
                className="w-full p-3 bg-gray-100 rounded-xl outline-none pr-16"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                VND
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 items-center gap-4">
            {/* CATEGORY */}
            <div>
              <label className="text-sm text-gray-500 font-semibold">
                Danh mục
              </label>
              <select
                name="categoryId"
                value={form.categoryId}
                onChange={handleChange}
                className="w-full mt-1 p-3 bg-gray-100 rounded-xl"
              >
                <option value="">Chọn danh mục</option>
                <option value="food">Ăn uống</option>
                <option value="69ea0c5f84dd17e28212ce91">Lương</option>
              </select>
            </div>

            {/* WALLET */}
            <div>
              <label className="text-sm text-gray-500 font-semibold">
                Ví/Tài khoản
              </label>
              <select
                name="walletId"
                value={form.walletId}
                onChange={handleChange}
                className="w-full mt-1 p-3 bg-gray-100 rounded-xl"
              >
                <option value="">Chọn ví</option>
                <option value="69eba605d927565b8f99c31b">Tiền mặt</option>
              </select>
            </div>
          </div>

          {/* DATE */}
          <div>
            <label className="text-sm text-gray-500 font-semibold">
              Ngày giao dịch
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-gray-100 rounded-xl"
            />
          </div>

          {/* ACTION */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-200 hover:bg-[#f3f3f5] rounded-lg hover:bg-accent transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className={`flex-1 px-4 py-2 rounded-lg transition-opacity ${
                type === "expense"
                  ? "bg-red-600 text-white hover:opacity-90"
                  : "bg-green-600 text-white hover:opacity-90"
              }`}
            >
              {"Thêm giao dịch"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
const PageSize = 15;
export default function Transaction() {
  const { isCollapsed } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [filter, setFilter] = useState<"all" | "income" | "expense">("all");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;
  const pageIndex = page - 1;
  const [pagination, setPagination] = useState({
    pageIndex,
    pageSize: PageSize,
  });

  // 🔥 Fetch data
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        setIsLoading(true);

        const res = await axiosInstance.get(
          "http://localhost:4000/api/transaction",
        );

        setTransactions(res.data.data);
      } catch (error) {
        console.error("failed to fetch transaction", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransaction();
  }, []);

  // 📊 Stats
  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      if (t.type === "income") income += t.amount;
      else expense += t.amount;
    });

    return {
      total: income + expense,
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  // filter theo income hay expense
  const filteredTransactions = useMemo(() => {
    if (filter === "all") return transactions;
    return transactions.filter((t) => t.type === filter);
  }, [transactions, filter]);

  // 📦 Table
  const table = useReactTable({
    data: filteredTransactions,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(), // 🔥 bắt buộc
    onPaginationChange: setPagination,
    onColumnFiltersChange: setColumnFilters, // 🔥 quan trọng
    autoResetPageIndex: false,
    state: {
      pagination,
      columnFilters,
    },
  });

  const setPage = (page: number) => {
    setSearchParams({ page: String(page) });
  };
  // debounce (tránh lag) cho filter

  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      pageIndex,
    }));
  }, [pageIndex]);

  useEffect(() => {
    setPage(1);
  }, [filter]);
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenModal(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);
  const total = filteredTransactions.length;

  const from = total === 0 ? 0 : pageIndex * PageSize + 1;
  const to = Math.min((pageIndex + 1) * PageSize, total);

  return (
    <div
      className={`p-4 lobster-regular pt-6 transition-all duration-300 ${
        isCollapsed ? "lg:ml-20" : "lg:ml-64"
      }`}
    >
      {/* HEADER */}
      <div className={styles.header.container}>
        <div>
          <h1 className={styles.header.title}>Giao dịch</h1>
          <p className={styles.header.subtitle}>
            Quản lý tất cả giao dịch thu chi
          </p>
        </div>
        <button
          onClick={() => setOpenModal(true)}
          className="bg-black flex items-center gap-1 cursor-pointer text-white p-2 px-4 hover:bg-gray-800 rounded-xl"
        >
          <Plus size={20} />
          Thêm giao dịch
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard
          title="Tổng giao dịch"
          value={stats.total}
          icon={<DollarSign className={styles.statCards.icon("green")} />}
          color="green"
        />
        <StatCard
          title="Tổng thu nhập"
          value={stats.income}
          icon={<ArrowUp className={styles.statCards.icon("green")} />}
          color="green"
        />
        <StatCard
          title="Tổng chi tiêu"
          value={stats.expense}
          icon={<ArrowDown className={styles.statCards.icon("red")} />}
          color="red"
        />
        <StatCard
          title="Chênh lệch"
          value={stats.balance}
          icon={<PiggyBank className={styles.statCards.icon("blue")} />}
          color="blue"
        />
      </div>
      {/* Filter */}
      <div className="grid grid-cols-5 gap-4 items-center mb-6">
        <div className="h-full bg-[#f3f3f5] col-span-3 rounded-lg border border-gray-200 flex items-center">
          <Search className="ml-2" color="#717182" />
          <input
            value={
              (table.getColumn("description")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("description")?.setFilterValue(event.target.value)
            }
            className="w-full h-full ml-2 bg-[#f3f3f5] p-3 outline-none rounded-lg "
            placeholder="Tìm kiếm giao dịch..."
          />
        </div>
        <div className="h-full flex gap-3 items-center col-span-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setFilter("all")}
            className={`h-full flex-1 px-3 py-2 rounded-lg text-sm transition cursor-pointer ${
              filter === "all"
                ? "bg-white shadow text-black"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Tất cả
          </button>

          <button
            onClick={() => setFilter("income")}
            className={`h-full flex-1 px-3 py-2 rounded-lg text-sm cursor-pointer transition ${
              filter === "income"
                ? "bg-green-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Thu nhập
          </button>

          <button
            onClick={() => setFilter("expense")}
            className={`h-full flex-1 px-3 py-2 rounded-lg text-sm cursor-pointer transition ${
              filter === "expense"
                ? "bg-red-500 text-white shadow"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Chi tiêu
          </button>
        </div>
      </div>
      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="text-center py-10 text-gray-500">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              {/* HEADER */}
              <thead className="bg-gray-50 sticky top-0 z-1 h-14">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-200"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>

              {/* BODY */}
              <tbody>
                {table.getRowModel().rows.map((row, index) => (
                  <tr
                    key={row.id}
                    className={`transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/40"
                    } hover:bg-blue-50`}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-4 py-3 border-b border-gray-200 text-gray-700 "
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* EMPTY */}
        {!isLoading && transactions.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            Không có giao dịch
          </div>
        )}
      </div>
      <div className="flex items-center justify-end space-x-2 pt-4">
        <div className="text-xs text-muted-foreground py-4 flex-1 ">
          Hiển thị{" "}
          <strong>
            {from} – {to}
          </strong>{" "}
          trong <strong>{total}</strong> kết quả
        </div>
        <div>
          <AutoPagination
            page={page}
            pageSize={table.getPageCount()}
            onPageChange={setPage}
          />
        </div>
      </div>
      <AddTransactionModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={async () => {
          // reload data
          const res = await axiosInstance.get(
            "http://localhost:4000/api/transaction",
          );
          setTransactions(res.data.data);
        }}
      />
    </div>
  );
}

// 🔥 Component nhỏ cho Stat Card
function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "green" | "red" | "blue";
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 border-gray-100">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <span>{title}</span>
          <span className={"text-2xl font-bold text-gray-800 mt-1"}>
            {formatCurrency(value)}
          </span>
        </div>
        <span className={styles.statCards.iconContainer(color)}>{icon}</span>
      </div>
    </div>
  );
}
