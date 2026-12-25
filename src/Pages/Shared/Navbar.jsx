import { useState } from "react";
import { Link, NavLink } from "react-router";
import { FiGrid, FiHelpCircle, FiHome, FiLogOut, FiMenu, FiSearch, FiUser, FiX } from "react-icons/fi";
import Logo from "../../assets/logo.png";
import userL from "../../assets/user.png";
import useAuth from "../../Hooks/useAuth";
import { categoryItems } from "../../Components/Categories/Categories";

const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
        isActive ? "bg-emerald-50 text-[#197838]" : "text-slate-700 hover:text-[#197838]"
    }`;

function Navbar() {
    const { user, LogOut } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        LogOut().catch((error) => console.log(error));
    };

    const links = (
        <>
            {user && <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>}
            <NavLink to="/about" className={linkClass}>About us</NavLink>
            <NavLink to="/faq" className={linkClass}>FAQ</NavLink>
        </>
    );

    const search = (
        <label className="flex w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 focus-within:border-[#3DA25E]">
            <FiSearch className="shrink-0 text-slate-400" />
            <input type="search" placeholder="Search products" className="w-full bg-transparent text-sm outline-none" />
        </label>
    );

    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="flex items-center gap-3 px-3 py-2 lg:px-6">
                <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                    className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
                >
                    <FiMenu size={22} />
                </button>

                <Link to="/" className="shrink-0">
                    <img src={Logo} alt="WeBuy Logo" className="h-9 w-auto lg:h-12" />
                </Link>

                <div className="mx-auto hidden w-full max-w-lg md:block">{search}</div>

                <div className="ml-auto flex items-center gap-2 md:ml-0">
                    <nav className="hidden items-center gap-1 lg:flex">{links}</nav>

                    {user ? (
                        <>
                            <img
                                src={user.photoURL || userL}
                                alt="Profile"
                                className="h-9 w-9 rounded-full border border-slate-200 object-cover"
                            />
                            <button onClick={handleLogout} className="btn btn-sm btn-outline hidden lg:inline-flex">
                                Log Out
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-sm border-none bg-[#197838] text-white">
                            Log in
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile search */}
            <div className="px-3 pb-2 md:hidden">{search}</div>

            {/* Mobile drawer */}
            <div className={`fixed inset-0 z-50 transition-[visibility] duration-300 lg:hidden ${menuOpen ? "visible" : "invisible"}`}>
                <div
                    onClick={closeMenu}
                    className={`absolute inset-0 bg-slate-900/40 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
                />
                <button type="button" onClick={closeMenu} aria-label="Close menu" className="absolute right-3 top-6 text-white">
                    <FiX size={32} />
                </button>

                {/* any link tap closes drawer */}
                <aside
                    onClick={(e) => e.target.closest("a") && closeMenu()}
                    className={`relative h-full w-[72%] max-w-xs overflow-y-auto bg-white p-4 shadow-2xl transition-transform duration-300 ${
                        menuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    {/* Greeting card */}
                    <div className="flex items-center gap-3 rounded-xl bg-orange-400 p-3 text-white">
                        <img src={user?.photoURL || userL} alt="Profile" className="h-10 w-10 rounded-full bg-white object-cover" />
                        <div className="min-w-0">
                            <p className="truncate font-semibold">Hello {user?.displayName || "there"}!</p>
                            {user ? (
                                <Link to="/dashboard" className="text-sm">Dashboard</Link>
                            ) : (
                                <Link to="/login" className="text-sm">Sign in</Link>
                            )}
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="mt-6 divide-y divide-slate-200 rounded-xl bg-slate-100 px-4">
                        {categoryItems.map(({ name }) => (
                            <NavLink
                                key={name}
                                to={`/category/${encodeURIComponent(name)}`}
                                className={({ isActive }) =>
                                    `block py-3 text-sm ${isActive ? "font-semibold text-[#197838]" : "text-slate-800"}`
                                }
                            >
                                {name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Quick links */}
                    <h2 className="mt-6 font-bold text-slate-600">Quick Links</h2>
                    <span className="mt-1 block h-0.5 w-8 bg-orange-400" />
                    <div className="mt-3 rounded-xl bg-slate-100 px-4 py-1 text-sm text-slate-800">
                        <Link to="/faq" className="flex items-center gap-3 py-2.5">
                            <FiHelpCircle size={20} /> Faqs
                        </Link>
                        <Link to="/about" className="flex items-center gap-3 py-2.5">
                            <FiUser size={20} /> About Us
                        </Link>
                        {user && (
                            <button
                                type="button"
                                onClick={() => {
                                    handleLogout();
                                    closeMenu();
                                }}
                                className="flex w-full bg-black text-white items-center gap-3 py-2.5 px-2 rounded-xl"
                            >
                                <FiLogOut size={20} /> Log Out
                            </button>
                        )}
                    </div>
                </aside>
            </div>
            {/* Bottom bar: mobile only */}
            <nav className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-2 bg-orange-400 text-[11px] font-medium uppercase text-white lg:hidden">
                <Link to="/" className="flex flex-col items-center justify-center gap-1">
                    <FiHome size={20} /> Home
                </Link>
                <button type="button" onClick={() => setMenuOpen(true)} className="flex flex-col items-center justify-center gap-1 uppercase">
                    <FiGrid size={20} /> Category
                </button>
               
            </nav>
        </header>
    );
}

export default Navbar;