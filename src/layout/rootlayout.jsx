import { Outlet } from "react-router";
import Navbar from "../Pages/Shared/navbar";
import Footer from "../Pages/Shared/Footer";
import Categories from "../Components/Categories/Categories";
import StorefrontCart from "../Components/Cart/StorefrontCart";
import { RiMapPin2Fill } from "react-icons/ri";
import { IoMailSharp } from "react-icons/io5";
import { FaPhone } from "react-icons/fa";
import FloatingSocial from "../Components/FloatingSocial";

const RootLayout = () => {
    return (
        <div className="flex h-dvh flex-col pb-16 lg:pb-0">
            {/* Top bar: hidden on mobile */}
            <div className="hidden justify-between bg-[#14532D] p-2 text-sm text-white md:flex">
                <div className="flex items-center gap-1">
                    <RiMapPin2Fill className="text-green-400" />
                    <span>Gulbadan Supermarket, Moulvibazar, Dhaka</span>
                </div>
                <div className="flex gap-4">
                    <a href="mailto:Info@webuyltd.com" className="flex items-center gap-1">
                        <IoMailSharp  className="text-green-400"/>
                        <span>Info@webuyltd.com</span>
                    </a>
                    <a href="tel:+8801925837424" className="flex items-center gap-1">
                        <FaPhone className="rotate-90 text-green-400" />
                        <span>+880 1925-837424</span>
                    </a>
                </div>
            </div>

            <Navbar />

            {/* Main Layout */}
            <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-[1fr_6fr] lg:gap-4">
                {/* Sidebar: desktop only, mobile uses navbar drawer */}
                <aside className="hidden overflow-y-auto bg-white lg:block">
                    <Categories />
                </aside>

                <main className="min-w-0 overflow-y-auto bg-orange-50">
                    <Outlet />
                    <Footer />
                </main>
            </div>

            <StorefrontCart />
            <FloatingSocial />
        </div>
    );
};

export default RootLayout;