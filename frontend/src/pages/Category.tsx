import { styles } from "@/assets/dummyStyles";
import { useAppContext } from "@/components/app-context";
import { formatCurrency } from "@/lib/utils";
import { useCategoryQuery } from "@/queries/useCategory";
import { useTransactionQuery } from "@/queries/useTransaction";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import ExpenseChart from "./chart/Chart";

const icons = [
  "🍜",
  "🍕",
  "🍔",
  "☕",
  "🍺",
  "🚗",
  "🚕",
  "🚌",
  "✈️",
  "🚲",
  "🛍️",
  "👕",
  "👟",
  "💄",
  "📱",
  "🎬",
  "🎮",
  "🎵",
  "📚",
  "⚽",
  "💡",
  "💧",
  "🔌",
  "📡",
];

export default function Category() {
  const { isCollapsed } = useAppContext();

  const [openModal, setOpenModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    budget: "",
  });

  const [selectedIcon, setSelectedIcon] = useState("");
  const [type, setType] = useState("expense");

  const { data: categories, isLoading, refetch } = useCategoryQuery();

  const { data: dataTransactions } = useTransactionQuery();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      alert("Vui lòng nhập tên danh mục");
      return;
    }

    if (!selectedIcon) {
      alert("Vui lòng chọn icon");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          icon: selectedIcon,
          type,
          budget: Number(formData.budget),
        }),
      });

      const data = await res.json();

      console.log(data);

      setOpenModal(false);

      setFormData({
        name: "",
        budget: "",
      });

      setSelectedIcon("");
      setType("expense");

      refetch();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className={`p-4 lobster-regular pt-6 transition-all duration-300 ${
        isCollapsed ? "lg:ml-20" : "lg:ml-64"
      }`}
    >
      {/* HEADER */}
      <div className={styles.header.container}>
        <div>
          <h1 className={styles.header.title}>Danh mục</h1>
          <p className={styles.header.subtitle}>Quản lý danh mục thu chi</p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-black flex items-center gap-1 cursor-pointer text-white p-2 px-4 hover:bg-gray-800 rounded-xl"
        >
          <Plus size={20} />
          Thêm danh mục
        </button>
      </div>

      {/* CHART */}
      <ExpenseChart
        data={[
          { name: "Ăn uống", spent: 4000000, budget: 4800000 },
          { name: "Di chuyển", spent: 2800000, budget: 3000000 },
          { name: "Mua sắm", spent: 3500000, budget: 4000000 },
          { name: "Giải trí", spent: 1800000, budget: 2500000 },
          { name: "Hóa đơn", spent: 1700000, budget: 2000000 },
          { name: "Khác", spent: 800000, budget: 1000000 },
        ]}
      />

      {/* CATEGORY LIST */}
      <div className="mt-6">
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold">Danh mục chi tiêu</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoading ? (
              <p>Đang tải...</p>
            ) : (
              categories?.map((category: any) => (
                <div
                  className="rounded-xl hover:shadow p-4 border border-gray-200 bg-white cursor-pointer"
                  key={category._id}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3 items-center">
                      <span className="text-3xl">{category.icon}</span>

                      <div>
                        <h4 className="font-medium">
                          {category.name.charAt(0).toUpperCase() +
                            category.name.slice(1)}
                        </h4>

                        <span className="text-gray-500 text-sm">
                          {
                            dataTransactions?.filter(
                              (dt: any) => dt.category?.id === category._id,
                            ).length
                          }{" "}
                          giao dịch
                        </span>
                      </div>
                    </div>

                    <div className="font-medium">
                      {formatCurrency(category.budget)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-[450px] rounded-3xl p-6 max-h-[90vh] overflow-y-auto relative">
            {/* CLOSE */}
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-5 right-5"
            >
              <X />
            </button>

            {/* TITLE */}
            <h2 className="text-3xl font-bold mb-8">Thêm danh mục mới</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* NAME */}
              <div>
                <label className="block mb-2 font-medium">Tên danh mục</label>

                <input
                  type="text"
                  name="name"
                  placeholder="VD: Ăn uống, Di chuyển..."
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              {/* TYPE */}
              <div>
                <label className="block mb-3 font-medium">Loại danh mục</label>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setType("expense")}
                    className={`p-4 rounded-2xl border text-lg font-medium transition ${
                      type === "expense" ? "bg-black text-white" : "bg-white"
                    }`}
                  >
                    Chi tiêu
                  </button>

                  <button
                    type="button"
                    onClick={() => setType("income")}
                    className={`p-4 rounded-2xl border text-lg font-medium transition ${
                      type === "income" ? "bg-black text-white" : "bg-white"
                    }`}
                  >
                    Thu nhập
                  </button>
                </div>
              </div>

              {/* ICON */}
              <div>
                <label className="block mb-3 font-medium">
                  Chọn biểu tượng
                </label>

                <div className="grid grid-cols-6 gap-3 max-h-72 overflow-y-auto border border-gray-200 rounded-2xl p-4">
                  {icons.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setSelectedIcon(icon)}
                      className={`text-3xl p-3 rounded-2xl border transition hover:scale-105 ${
                        selectedIcon === icon
                          ? "border-black bg-gray-100"
                          : "border-gray-200"
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* BUDGET */}
              <div>
                <label className="block mb-2 font-medium">
                  Ngân sách tháng (tùy chọn)
                </label>

                <input
                  type="number"
                  name="budget"
                  placeholder="0"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-black"
                />

                <p className="text-sm text-gray-500 mt-2">
                  Để trống nếu không muốn đặt ngân sách
                </p>
              </div>

              {/* ACTION */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  className="flex-1 border border-gray-300 p-4 rounded-2xl"
                >
                  Hủy
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-black text-white p-4 rounded-2xl hover:bg-gray-800"
                >
                  Thêm danh mục
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
