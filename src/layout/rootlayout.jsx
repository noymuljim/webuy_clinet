import { Outlet } from "react-router";
import Navbar from "../Pages/Shared/navbar";
import Footer from "../Pages/Shared/Footer";
import Categories from "../Components/Categories/Categories";

const rootlayout = () => {
    return (
        <div>
            <div>
                <h1 className="bg-green-500 text-white p-2 text-sm">
                    Gulbadan Supermarket, Moulvibazar, Dhaka.
                    Email: Info@webuyltd.com
                    Hot Line: +8801925837424</h1>
            </div>
            <Navbar></Navbar>
            <div className="bg-black text-white">
               <Categories></Categories>
            </div>
           <div className="max-w-7xl mx-auto">
             <Outlet></Outlet>
           </div>
            <Footer></Footer>

        </div>
    );
};

export default rootlayout;