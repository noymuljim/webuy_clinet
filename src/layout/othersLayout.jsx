import { Outlet } from "react-router";
import Footer from "../Pages/Shared/Footer";
import Navbar from "../Pages/Shared/navbar";
import Categories from "../Components/Categories/Categories";
import { FaPhone } from "react-icons/fa";
import { IoMailSharp } from "react-icons/io5";
import { RiMapPin2Fill } from "react-icons/ri";

const othersLayout = () => {
    return (
       <div>
             <div className="bg-[#3DA25E] text-white p-2 flex justify-between text-sm ">
            
                            <div className="flex items-center gap-1">
                                <RiMapPin2Fill />
                                <h1 >
                                    Gulbadan Supermarket, Moulvibazar, Dhaka
                                </h1>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-1"><IoMailSharp />
            
                                    <h1>
                                        Info@webuyltd.com
                                    </h1></div>
            
                                <div className="flex items-center gap-1">
                                    <FaPhone className="rotate-90" />
                                    <h1>
                                        +8801925837424
                                    </h1>
                                </div>
                            </div>
            
                        </div>

            <Navbar />

            {/* Main Layout */}
            <div className="grid grid-cols-[1.2fr_6fr] gap-4">

                {/* Categories Sidebar */}
                <aside className="bg-white h-[calc(100vh-120px)] overflow-y-auto">
                    <Categories />
                </aside>

                {/* Main Content */}
                <main className="h-[calc(100vh-120px)] overflow-y-auto min-w-0">
                    <Outlet />
                       <Footer />
                </main>

            </div>

         
        </div>
    );
};

export default othersLayout;