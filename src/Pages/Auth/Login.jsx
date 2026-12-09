import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import SocialLogin from "./SocialLogin";
import img from "../../assets/loginlogo.jpeg";
import img2 from "../../assets/logo.png"
const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signInUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = (data) => {
    signInUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen lg:h-screen lg:max-h-screen flex flex-col-reverse lg:flex-row bg-white font-sans lg:overflow-hidden">
      {/* Left / Bottom Form Sheet */}
      <div className="relative flex-1 flex flex-col justify-center items-center px-6 py-8 sm:py-10 lg:px-16 bg-white rounded-t-3xl lg:rounded-none -mt-14 lg:mt-0 min-h-[70vh] lg:min-h-0 lg:h-full shadow-[0_-10px_30px_rgba(0,0,0,0.12)] lg:shadow-none z-20 overflow-y-auto">
        {/* Form Container */}
        <div className="w-full max-w-md z-10">
          <div className="text-center mb-6 lg:mb-8">
            <div className="flex py-5 justify-center">
              <img className="h-[50px] w-[200px] " src={img2} alt="" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-[#3730a3]">
              Welcome back
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
              Sign in to access your account and continue shopping
            </p>
          </div>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Email Address
              </label>
              <input
                type="email"
                {...register("email", { required: true })}
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition"
              />
              {errors.email?.type === "required" && (
                <p className="text-red-500 text-xs mt-1">Email is required</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Password
              </label>
              <input
                type="password"
                {...register("password", {
                  required: true,
                  minLength: 6,
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
                })}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition"
              />
              {errors.password?.type === "required" && (
                <p className="text-red-500 text-xs mt-1">Password is required</p>
              )}
              {errors.password?.type === "minLength" && (
                <p className="text-red-500 text-xs mt-1">
                  Password needs 6 characters or more
                </p>
              )}
              {errors.password?.type === "pattern" && (
                <p className="text-red-500 text-xs mt-1">
                  Must include 1 uppercase, 1 lowercase, 1 number, and 1 special character
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="w-full sm:w-48 py-3 lg:py-2.5 px-6 bg-[#4f46e5] hover:bg-[#4338ca] active:bg-[#3730a3] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm transition cursor-pointer"
              >
                LOGIN
              </button>
            </div>
          </form>

          {/* Divider & Social Login */}
          <div className="relative flex py-5 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-3 text-xs uppercase text-gray-400 font-medium">
              or 
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <div className="flex justify-center">
            <SocialLogin />
          </div>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-700 font-medium mt-6">
            New here?{" "}
            <Link
              state={location.state}
              to="/register"
              className="font-semibold text-[#4f46e5] underline hover:text-indigo-800 transition"
            >
              Register
            </Link>
          </p>
        </div>
      </div>

      {/* Right / Top Image Panel (No blue bg, max-h-screen on PC) */}
      <div className="relative h-[38vh] lg:h-screen lg:max-h-screen lg:w-[48%] bg-gray-50 flex items-center justify-center overflow-hidden shrink-0">
        <img
          src={img}
          alt="Login Illustration"
          className="w-full h-full max-h-screen object-cover object-center"
        />
      </div>
    </div>
  );
};

export default Login;
