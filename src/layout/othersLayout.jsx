import { Outlet } from "react-router";
import Footer from "../Pages/Shared/Footer";
import Navbar from "../Pages/Shared/navbar";
import Categories from "../Components/Categories/Categories";

const othersLayout = () => {
    return (
        <div>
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

export default othersLayout;