import { useForm } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";
import axios from "axios";
import { Link, useLocation } from "react-router";
import rimg from "../../assets/reg.jpeg";
import SocialLogin from "./SocialLogin";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useState } from "react";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { toast } from "react-toastify";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const { registerUser, updateUserProfile } = useAuth();
    const location = useLocation();

    const axiosSecure = useAxiosSecure()



    const handleRegister = (data) => {
        const profileImage = data.photo[0];

        registerUser(data.email, data.password)
            .then(result => {
                console.log(result.user);

                const formData = new FormData();
                formData.append('image', profileImage);

                const imgAiPIurl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;

                axios.post(imgAiPIurl, formData).then(res => {
                    const photoURL = res.data.data.url;

                    const userProfile = {
                        displayName: data.name,
                        photoURL: photoURL,
                        email: data.email,

                    };
                    axiosSecure.post('/users', userProfile)
                        .then(res => {
                            if (res.data.insertedId) {
                                toast.success("Account created successfully! 🎉");

                            }
                        })

                        
                    updateUserProfile(userProfile)
                        .then(() => {
                            console.log('user profile updated');
                        })
                        .catch(err => {
                            console.log(err);
                        });
                });
            })
            .catch(error => {
                console.log(error);
            });
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-[#4f46e5] lg:bg-white font-sans">
            {/* Left / Top Gradient Brand Panel */}
            <div>
                <img className="max-h-screen" src={rimg} alt="" />
            </div>

            {/* Right / Bottom Registration Form Card (Rounded top corners on mobile) */}
            <div className="relative flex-1 flex flex-col justify-center items-center px-6 py-8 sm:py-10 lg:px-16 bg-white rounded-t-3xl lg:rounded-none -mt-6 lg:mt-0 shadow-[0_-8px_25px_rgba(0,0,0,0.08)] lg:shadow-none z-20 overflow-hidden">



                {/* Form Container */}
                <div className="w-full max-w-md z-10">
                    <h1 className="text-2xl lg:text-3xl font-bold text-[#3DA25E] text-center mb-6 lg:mb-8">
                        Create new account
                    </h1>

                    <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
                        {/* Name */}
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                                Name
                            </label>
                            <input
                                type="text"
                                {...register('name', { required: true })}
                                placeholder="Enter your name"
                                className="w-full px-3.5 py-2.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg lg:rounded focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition"
                            />
                            {errors.name?.type === 'required' && (
                                <p className="text-red-500 text-xs mt-1">Name is required</p>
                            )}
                        </div>

                        {/* Email Address */}
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                {...register('email', { required: true })}
                                placeholder="Enter your email"
                                className="w-full px-3.5 py-2.5 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg lg:rounded focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition"
                            />
                            {errors.email?.type === 'required' && (
                                <p className="text-red-500 text-xs mt-1">Email is required</p>
                            )}
                        </div>
                        {/* Password */}
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    {...register("password", {
                                        required: true,
                                        minLength: 6,
                                        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/
                                    })}
                                    placeholder="Enter your password"
                                    className="w-full px-3.5 py-2.5 pr-11 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                >
                                    {showPassword ? (
                                        <LuEye size={18} />
                                    ) : (
                                        <LuEyeClosed size={18} />
                                    )}
                                </button>
                            </div>

                            {errors.password?.type === "required" && (
                                <p className="text-red-500 text-xs mt-1">
                                    Password is required
                                </p>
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

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                                Confirm Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    {...register("confirmPassword", {
                                        required: "Please confirm your password",
                                        validate: (value) =>
                                            value === watch("password") || "Passwords do not match",
                                    })}
                                    placeholder="Confirm your password"
                                    className="w-full px-3.5 py-2.5 pr-11 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                                >
                                    {showConfirmPassword ? (
                                        <LuEye size={18} />
                                    ) : (
                                        <LuEyeClosed size={18} />
                                    )}
                                </button>
                            </div>

                            {errors.confirmPassword && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>
                        {/* Profile Photo */}
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                                Profile Photo
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                {...register('photo', { required: true })}
                                className="w-full text-xs text-gray-500 border border-gray-300 rounded-lg lg:rounded cursor-pointer bg-white
                                file:mr-3 file:py-2.5 file:px-4 file:border-0 file:text-xs file:font-semibold
                                file:bg-indigo-50 file:text-[#4f46e5] hover:file:bg-indigo-100 transition"
                            />
                            {errors.photo?.type === 'required' && (
                                <p className="text-red-500 text-xs mt-1">Profile photo is required</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="pt-3 flex justify-center">
                            <button
                                type="submit"
                                className="w-full sm:w-48 py-3 lg:py-2.5 px-6 bg-[#3DA25E] lg:bg-[#128137] hover:bg-[#3DA25E] lg:hover:bg-[#3DA25E]  text-white text-xs font-bold uppercase tracking-wider rounded-lg lg:rounded shadow-sm transition cursor-pointer"
                            >
                                SIGN UP
                            </button>
                        </div>
                    </form>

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


                    <p className="text-center text-sm text-gray-700 font-medium mt-5 lg:mt-6">
                        Already registered?{" "}
                        <Link
                            state={location.state}
                            to="/login"
                            className="font-semibold text-[#4f46e5] underline hover:text-indigo-800 transition"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
