import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import type { RegisterBodyType } from "@/validationsSchema/auth.schema"; // Đảm bảo bạn đã định nghĩa type này
import { useRegisterMutation } from "@/queries/useUser"; // Giả định bạn có hook này
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { mutateAsync: registerMutateAsync, isPending } = useRegisterMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterBodyType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: RegisterBodyType) => {
    if (isPending) return;

    try {
      const result = await registerMutateAsync({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (result) {
        toast.success("Đăng ký tài khoản thành công!");
        navigate("/login");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(
        error?.response?.data?.message || "Đăng ký thất bại, vui lòng thử lại",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="w-full max-w-md rounded-2xl shadow-lg overflow-hidden bg-white">
        {/* Header */}
        <div className="bg-linear-to-r from-teal-500 to-green-600 text-white text-center py-10">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
          </div>
          <h2 className="text-2xl font-bold">Create Account</h2>
          <p className="text-sm opacity-90">
            Join ExpenseTracker to manage your finances
          </p>
        </div>

        {/* Form */}
        <form className="p-6" noValidate onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Mail className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="text"
                {...register("name", {
                  required: "Tên là bắt buộc",
                })}
                placeholder="John Doe"
                className="bg-transparent outline-none w-full"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Mail className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="email"
                {...register("email", {
                  required: "Email là bắt buộc",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Email không hợp lệ",
                  },
                })}
                placeholder="you@gmail.com"
                className="bg-transparent outline-none w-full"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Lock className="w-5 h-5 text-gray-400 mr-2" />
              <input
                {...register("password", {
                  required: "Password là bắt buộc",
                  minLength: { value: 6, message: "Tối thiểu 6 ký tự" },
                })}
                type={showPassword ? "text" : "password"}
                placeholder="*******"
                className="bg-transparent outline-none w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-400" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Lock className="w-5 h-5 text-gray-400 mr-2" />
              <input
                {...register("confirmPassword", {
                  required: "Vui lòng xác nhận mật khẩu",
                  validate: (value) =>
                    value === password || "Mật khẩu không khớp",
                })}
                type={showConfirmPassword ? "text" : "password"}
                placeholder="*******"
                className="bg-transparent outline-none w-full"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-400" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full cursor-pointer bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold shadow-md transition disabled:bg-gray-400"
          >
            {isPending ? "Đang xử lý..." : "Đăng ký ngay"}
          </button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-5">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-600 font-medium hover:underline"
            >
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
