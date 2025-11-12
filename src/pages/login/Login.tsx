import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import Logo from "../../assets/logos/Logo.png";
import { useAuth } from "../../hooks/useAuth";

type FormData = {
  email: string;
  password: string;
};

const authSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(3, "Password must be at least 3 characters")
    .required("Password is required"),
});

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();

  const isLogin = location.pathname === "/auth/login";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(authSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: FormData) => {
    try {
      await auth.login(data.email, data.password);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      return;
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen bg-gray-50">
      {/* Left Branding Panel */}
      <div className="md:w-1/2 flex flex-col items-center justify-center bg-[#f5f8ff] p-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="logo flex flex-col items-center">
            <img src={Logo} alt="Logo" className="w-16 md:w-20" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#5673e0]">
              StoreIt4Me
            </h2>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#5673e0]">
            Stress-free
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-700 capitalize">
            Student storage and moving
          </h3>
          <p className="text-gray-500 text-lg max-w-md">
            Sign in to your account and manage your storage and moving needs.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="md:w-1/2 flex flex-col items-center justify-center p-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => navigate("/auth/login")}
            className={`px-6 py-2 rounded-t-md font-semibold transition-colors ${
              isLogin
                ? "bg-[#5673e0] text-white shadow-md"
                : "bg-white text-[#5673e0] border border-[#5673e0] hover:bg-gray-100"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => navigate("/auth/register")}
            className={`px-6 py-2 rounded-t-md font-semibold transition-colorbg-white text-[#5673e0] border border-[#5673e0] hover:bg-gray-100"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          {isLogin ? "Login to Your Account" : "Create Your Account"}
        </h2>

        {/* Form */}
        <form
          className="w-3/4 flex flex-col gap-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-1">
            <input
              type="email"
              placeholder="Email"
              className={`border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#5673e0] transition ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              {...register("email")}
            />
            {errors.email && (
              <span className="text-red-500 text-sm">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <input
              type="password"
              placeholder="Password"
              className={`border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#5673e0] transition ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
              {...register("password")}
            />
            {errors.password && (
              <span className="text-red-500 text-sm">
                {errors.password.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="disabled:bg-[#8ba7f8] bg-[#5673e0] text-white py-3 rounded-md disabled:cursor-not-allowed hover:bg-[#435ecf] cursor-pointer transition"
          >
            {"Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
