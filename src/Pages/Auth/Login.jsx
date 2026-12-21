import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import SocialLogin from "./SocialLogin";
import men from "../../assets/men.jpeg";
import logo from "../../assets/logo.png";

const Login = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { signInUser } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const [showPassword, setShowPassword] = useState(false);
    const [authError, setAuthError] = useState("");

    const handleLogin = async (data) => {
        setAuthError("");
        try {
            const result = await signInUser(data.email, data.password);
            console.log(result.user);
            navigate(location?.state || "/");
        } catch (error) {
            console.log(error);
            setAuthError(error?.message || "Invalid email or password. Please try again.");
        }
    };

    return (
        <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
            {/* Left Full-Bleed Visual Panel */}
            <div className="relative hidden lg:flex flex-col justify-between bg-slate-950 p-12 xl:p-16 text-white overflow-hidden">
                <img
                    src={men}
                    alt="Login visual"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/40" />

                       
            </div>

            {/* Right Full-Height Form Panel */}
            <div className="min-h-screen flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24 bg-white">
              
               

                {/* Centered Form Container */}
                <div className="w-full max-w-md mx-auto my-auto py-8">
                 <div className="flex flex-col justify-center items-center">
                   <div>
                    <img className="h-[60px] w-[200px] mb-3" src={logo} alt="" />
                  </div>
                    <div className="mb-8 text-center">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                           Log in
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Enter your credentials to access your account.
                        </p>
                    </div>
</div>
                    {authError && (
                        <div
                            role="alert"
                            className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {authError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(handleLogin)} className="space-y-5" noValidate>
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-slate-700 mb-1.5"
                            >
                                Email address
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                {...register("email", {
                                    required: "Email is required.",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Enter a valid email address.",
                                    },
                                })}
                                className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
                                    errors.email
                                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                                        : "border-slate-300 focus:border-slate-900 focus:ring-slate-900/10"
                                }`}
                            />
                            {errors.email && (
                                <p className="mt-1.5 text-xs font-medium text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-slate-700 mb-1.5"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    {...register("password", {
                                        required: "Password is required.",
                                        minLength: {
                                            value: 6,
                                            message: "Password must be at least 6 characters.",
                                        },
                                        pattern: {
                                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
                                            message:
                                                "Include uppercase, lowercase, a number, and a special character.",
                                        },
                                    })}
                                    className={`w-full rounded-xl border pl-3.5 pr-16 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
                                        errors.password
                                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                                            : "border-slate-300 focus:border-slate-900 focus:ring-slate-900/10"
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute inset-y-0 right-0 px-3.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1.5 text-xs font-medium text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2.5 text-slate-400">
                                Or
                            </span>
                        </div>
                    </div>

                    {/* Centered Rounded Social Login */}
                    <div className="flex justify-center">
                        <SocialLogin />
                    </div>

                    {/* Register Redirect */}
                    <p className="mt-8 text-center text-sm text-slate-600">
                        New here?{" "}
                        <Link
                            state={location.state}
                            to="/register"
                            className="font-semibold text-slate-900 underline underline-offset-4 hover:text-slate-700 transition"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>

            </div>
        </section>
    );
};

export default Login;
