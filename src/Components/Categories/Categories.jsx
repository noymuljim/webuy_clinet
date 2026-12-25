import { NavLink } from "react-router";
import {
    FiPercent,
    FiLayers,
    FiTrendingUp,
    FiBox,
    FiGrid,
    FiZap,
    FiHeart,
} from "react-icons/fi";
import { PiHammer } from "react-icons/pi";
import { RiSeedlingLine } from "react-icons/ri";
import { GiAlmond } from "react-icons/gi";
import { TbBrandSnapseed } from "react-icons/tb";
import { GiHotSpices } from "react-icons/gi";
import { GiHoneypot } from "react-icons/gi";
import { LuLeafyGreen } from "react-icons/lu";
import { MdOutlineAddBusiness } from "react-icons/md";




// eslint-disable-next-line react-refresh/only-export-components
export const categoryItems = [
    { name: "All product", icon: MdOutlineAddBusiness },
    { name: "Special Offer", icon: FiPercent },
    { name: "Combo", icon: FiLayers },
    { name: "Household", icon: PiHammer },
    { name: "Honey", icon: GiHoneypot },
    { name: "Oil", icon: LuLeafyGreen },

    { name: "Popular", icon: FiTrendingUp },
    { name: "Seeds", icon: RiSeedlingLine },
    { name: "Nuts", icon: GiAlmond },
    { name: "Dates", icon: TbBrandSnapseed },
    { name: "Spices", icon: GiHotSpices },
    { name: "Wholesale", icon: FiBox },
    { name: "Others", icon: FiGrid },
    { name: "New arrival", icon: FiZap },
    { name: "Baby care", icon: FiHeart },
];

const Categories = () => {
    return (
        <div className="px-5 py-6">
            <div className="flex flex-col gap-2">
                {categoryItems.map(({ name, icon: Icon }) => (
                    <NavLink
                        key={name}
                        to={`/category/${encodeURIComponent(name)}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${isActive
                                ? "bg-[#3DA25E] text-white shadow-xs"
                                : "text-slate-800 hover:bg-emerald-50 hover:text-[#197838]"
                            }`
                        }
                    >
                        <Icon className="text-base shrink-0" aria-hidden="true" />
                        <span>{name}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Categories;
