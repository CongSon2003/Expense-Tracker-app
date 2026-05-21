import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import type { LoginBodyType } from "@/validationsSchema/auth.schema";
import { useLoginMutation } from "@/queries/useUser";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "@/components/app-context";
import { ROUTES } from "@/lib/utils";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { mutateAsync: loginMutateAsync, isPending } = useLoginMutation();
  const { setIsAuth } = useAppContext();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginBodyType>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginBodyType) => {
    console.log("Form values:", data);
    if (isPending) return;

    try {
      const result = await loginMutateAsync({
        email: data.email,
        password: data.password,
      });

      if (result) {
        setIsAuth(true);
        toast.success("Đăng nhập thành công");
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Mật khẩu hoặc Email không đúng");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="w-full max-w-md rounded-2xl shadow-lg overflow-hidden bg-white">
        {/* Header */}
        <div className="bg-linear-to-r from-teal-500 to-green-600 text-white text-center py-10">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <p className="text-sm opacity-90">
            Sign in to your ExpenseTracker account
          </p>
        </div>

        {/* Form */}
        <form className="p-6" noValidate onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Mail className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="email"
                {...register("email", { required: "Email là bắt buộc" })}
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
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <Lock className="w-5 h-5 text-gray-400 mr-2" />
              <input
                {...register("password", {
                  required: "Password là bắt buộc",
                  minLength: {
                    value: 6,
                    message: "Tối thiểu 6 ký tự",
                  },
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

          {/* Remember */}
          {/* <div className="flex items-center mb-5">
            <input
              type="checkbox"
              name="remember"
              className="mr-2"
              onChange={handleChange}
            />
            <span className="text-sm text-gray-600">Remember me</span>
          </div> */}

          {/* Button */}
          <button
            type="submit"
            className="w-full cursor-pointer bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold shadow-md transition"
          >
            {isSubmitting ? "Loading..." : "Đăng nhập"}
          </button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-5">
            Don't have an account?{" "}
            <Link
              to={ROUTES.REGISTER}
              className="text-green-600 font-medium cursor-pointer"
            >
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
