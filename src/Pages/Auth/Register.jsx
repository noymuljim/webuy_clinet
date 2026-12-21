import { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";
import SocialLogin from "./SocialLogin";
import Limg from "../../assets/rejlogo.jpeg";
import logo from "../../assets/logo.png"
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
const Register = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();
    const { registerUser, updateUserProfile } = useAuth();
 const location = useLocation()
    const navigate = useNavigate()
    const axiosSecure = useAxiosSecure()




    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = async (data) => {
        const profileImage = data.photo[0];


        try {
            const result = await registerUser(data.email, data.password);
            const formData = new FormData();









            formData.append('image', profileImage)
         const imgAiIurl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;

            axios.post(imgAiIurl, formData)
                .then(res => {
                    console.log('after img upld', res.data.data.url);

                    const photoURL = res.data.data.url;


                    const userInfo = {
                        email: data.email,
                        displayName: data.name,
                        photoURL: photoURL
                    }
                    axiosSecure.post('/users', userInfo)
                        .then(res => {
                            if (res.data.insertedId) {
                                console.log('user created in db')
                            }
                        })

                    const userProfile = {
                        displayName: data.name,
                        photoURL: res.data.data.url
                    }
                    updateUserProfile(userProfile)
                        .then(() => {
                            console.log('user profile updated')
                                navigate(location.state || '/')



                        })
                        .catch(err => {
                            console.log(err)
                        })
                })



            console.log(result.user);
        } catch (error) {
            console.log(error?.message);
        }
    };

    return (
        <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
            {/* Left Full-Bleed Visual Panel */}
            <div className="relative hidden lg:flex flex-col justify-between bg-black p-12 xl:p-16 text-white overflow-hidden">
                <img
                    src={Limg}
                    alt="Registration visual"
                    className="absolute inset-0 h-full w-full object-cover "
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/40" />



            </div>

            {/* Right Full-Height Form Panel */}
            <div className="min-h-screen flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24 bg-white">


                {/* Centered Form Container */}
                <div className="w-full max-w-md mx-auto my-auto py-8">

                    <div className="mb-8 text-center flex flex-col justify-center items-center">
                        <img className="h-[60px] w-[200px] mb-3" src={logo} alt="" />
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                            Create an account
                        </h1>

                    </div>



                    <form onSubmit={handleSubmit(handleRegister)} className="space-y-5" noValidate>

                        {/* name */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-slate-700 mb-1.5"
                            >
                                Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                {...register("name", { required: "Name is required." })}
                                className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 ${errors.name
                                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                                        : "border-slate-300 focus:border-slate-900 focus:ring-slate-900/10"
                                    }`}
                                placeholder="Enter your name"
                            />

                            {errors.name && (
                                <p className="mt-1.5 text-xs font-medium text-red-600">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* photo */}
                        <div>
                            <label
                                htmlFor="photo"
                                className="block text-sm font-medium text-slate-700 mb-1.5"
                            >
                                Photo
                            </label>

                            <input
                                id="photo"
                                type="file"
                                accept="image/*"
                                {...register("photo", { required: "Photo is required." })}
                                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-600 outline-none transition focus:ring-2 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-slate-700 hover:file:bg-slate-200 ${errors.photo
                                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                                        : "border-slate-300 focus:border-slate-900 focus:ring-slate-900/10"
                                    }`}
                            />

                            {errors.photo && (
                                <p className="mt-1.5 text-xs font-medium text-red-600">
                                    {errors.photo.message}
                                </p>
                            )}
                        </div>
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
                                className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 ${errors.email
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
                                    autoComplete="new-password"
                                    placeholder="Create a strong password"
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
                                    className={`w-full rounded-xl border pl-3.5 pr-16 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 ${errors.password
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
                            {isSubmitting ? "Creating account..." : "Create account"}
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

                    {/* Social Login */}
                    <div className="flex justify-center items-center">
                        <SocialLogin />
                    </div>
                    <p className="mt-8 text-center text-sm text-slate-600">
                        Already have an account?{" "}
                        <Link
                            state={location.state}
                            to="/login"
                            className="font-semibold text-slate-900 underline underline-offset-4 hover:text-slate-700 transition"
                        >
                            Login
                        </Link>
                    </p>
                </div>


            </div>
        </section>
    );
};

export default Register;
