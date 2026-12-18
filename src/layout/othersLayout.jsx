import { Outlet } from "react-router";
import Footer from "../Pages/Shared/Footer";
import Navbar from "../Pages/Shared/navbar";
import Categories from "../Components/Categories/Categories";

const othersLayout = () => {
    return (
       <div>
            <div>
                <h1 className="bg-green-500 text-white p-2 text-sm">
                    Gulbadan Supermarket, Moulvibazar, Dhaka.
                    Email: Info@webuyltd.com
                    Hot Line: +8801925837424
                </h1>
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