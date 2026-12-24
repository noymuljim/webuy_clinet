import { Link, NavLink, Outlet } from "react-router";
import { IoMdAdd } from "react-icons/io";
import { RiHomeSmile2Line } from "react-icons/ri";
import { MdEmojiPeople, MdOutlineManageSearch, MdOutlineShoppingCartCheckout } from "react-icons/md";
import { FiBell, FiMessageSquare, FiLogOut } from "react-icons/fi";
import logo from "../assets/slogo.png";
import useRole from "../Hooks/useRole";
import useAuth from "../Hooks/useAuth";


const DashboardLayout = () => {

    const { role } = useRole();

 const { user} = useAuth();
  

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-150 ${
            isActive
                ? "bg-[#88c54e] text-white shadow-2xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`;

        

 

    return (
        <div className="min-h-screen bg-[#F3F5F8] text-slate-800 font-sans">
            <div className="drawer lg:drawer-open">
                <input
                    id="my-drawer-4"
                    type="checkbox"
                    className="drawer-toggle inline"
                />

                {/* Main Content Area */}
                <div className="drawer-content flex flex-col min-w-0">
                    {/* Top Header */}
                    <header className="w-full px-5 sm:px-8 pt-5 pb-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <label
                                htmlFor="my-drawer-4"
                                aria-label="open sidebar"
                                className="btn btn-square btn-ghost btn-sm drawer-button rounded-xl bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100 shadow-2xs"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2"
                                    fill="none"
                                    stroke="currentColor"
                                    className="my-1.5 inline-block size-4"
                                >
                                    <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                                    <path d="M9 4v16"></path>
                                    <path d="M14 10l2 2l-2 2"></path>
                                </svg>
                            </label>

                            <div>
                                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
                                    Dashboard
                                </h1>
                               
                            </div>
                        </div>

                        {/* Right Header Actions & Profile */}
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                aria-label="Messages"
                                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200/70 text-slate-600 hover:text-slate-900 shadow-2xs transition cursor-pointer"
                            >
                                <FiMessageSquare size={17} />
                            </button>

                            <button
                                type="button"
                                aria-label="Notifications"
                                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200/70 text-slate-600 hover:text-slate-900 shadow-2xs transition cursor-pointer"
                            >
                                <FiBell size={17} />
                            </button>

                          <div className="flex items-center gap-2.5 pl-1">
    <div className="h-10 w-10 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center overflow-hidden shrink-0">
        {user?.photoURL ? (
            <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                className="h-full w-full object-cover"
            />
        ) : (
            <span className="text-sm font-bold text-[#197838]">
                {user?.displayName?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
            </span>
        )}
    </div>

    <div className="hidden md:block leading-tight">
        <p className="truncate text-sm font-bold">
            {user?.displayName || "No name"}
        </p>

        <p className="truncate text-xs capitalize text-base-content/60">
            {role}
        </p>
    </div>
</div>
                        </div>
                    </header>

                    {/* Outlet Page Content */}
                    <main className="flex-1 px-5 sm:px-8 py-4">
                        <Outlet />
                    </main>
                </div>

                {/* Left Sidebar */}
                <div className="drawer-side is-drawer-close:overflow-visible z-30">
                    <label
                        htmlFor="my-drawer-4"
                        aria-label="close sidebar"
                        className="drawer-overlay"
                    ></label>

                    <div className="flex min-h-full flex-col justify-between bg-white border-r border-slate-200/70 is-drawer-close:w-16 is-drawer-open:w-64 transition-all duration-200">
                        <div className="w-full">
                            {/* Brand Logo */}
                            <Link to="/">
                            <div className="px-4 pt-6 pb-5 flex items-center gap-2.5">
                                <img
                                    src={logo}
                                    alt="WeBuy"
                                    className="h-8 w-8 object-contain shrink-0"
                                />
                                <span className="is-drawer-close:hidden text-xl font-extrabold tracking-tight text-slate-900">
                                    WeBuy
                                </span>
                            </div></Link>

                            {/* Navigation Links (Kept individually as before) */}
                            <ul className="menu w-full px-3 gap-1.5">
                                <li>
                                    <NavLink
                                        to="/"
                                        end
                                        className={linkStyle}
                                        data-tip="Landing page"
                                    >
                                        <RiHomeSmile2Line className="shrink-0 text-lg" />
                                        <span className="is-drawer-close:hidden">
                                            Landing page
                                        </span>
                                    </NavLink>
                                </li>

                              {
                              role ==="admin" && <>
                                <li>
                                    <NavLink
                                        to="/dashboard/add_product"
                                        className={linkStyle}
                                        data-tip="Add product"
                                    >
                                        <IoMdAdd className="shrink-0 text-lg" />
                                        <span className="is-drawer-close:hidden">
                                            Add product
                                        </span>
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/dashboard/manage_product"
                                        className={linkStyle}
                                        data-tip="Manage Product"
                                    >
                                        <MdOutlineManageSearch className="shrink-0 text-lg" />
                                        <span className="is-drawer-close:hidden">
                                            Manage product
                                        </span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/dashboard/manage_admin"
                                        className={linkStyle}
                                        data-tip="Manage Admin"
                                    >

                                        <MdEmojiPeople className="shrink-0 text-lg" />
                                        <span className="is-drawer-close:hidden">
                                            Manage Admin
                                        </span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/dashboard/manage_all_orders"
                                        className={linkStyle}
                                        data-tip="Manage Admin"
                                    >

                                        <MdOutlineShoppingCartCheckout className="shrink-0 text-lg" />
                                        <span className="is-drawer-close:hidden">
                                            Manage all orders
                                        </span>
                                    </NavLink>
                                </li>
                                </>


                              }

                             {
                                role==="user" && <>
                                  <li>
                                    <NavLink
                                        to="/dashboard/my_orders"
                                        className={linkStyle}
                                        data-tip="Add product"
                                    >
                                        <IoMdAdd className="shrink-0 text-lg" />
                                        <span className="is-drawer-close:hidden">
                                           My Order
                                        </span>
                                    </NavLink>
                                </li>
                                </>
                             }

                              
                            </ul>
                        </div>

                        {/* Bottom Profile & Logout Section (Matches Reference) */}
                        <div className="p-4 border-t border-slate-100 is-drawer-close:hidden">
                            <div className="flex flex-col items-center text-center mb-4">
                                <div className="h-12 w-12 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-base font-bold text-[#197838] mb-2">
                                    WB
                                </div>
                                <p className="text-sm font-bold text-slate-900">
                                    WeBuy Admin
                                </p>
                                <p className="text-xs text-slate-400">
                                    Store Manager
                                </p>
                            </div>

                            <NavLink
                                to="/"
                                className="flex items-center justify-center gap-2 w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
                            >
                                <FiLogOut className="text-sm" />
                                <span>Log Out</span>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
