
import { NavLink } from "react-router";

const Categories = () => {
    const AllCategories = [
        "Combo",
        "Household Items",
        "Popular",
        "Seeds",
        "Nuts",
        "Dates",
        "Spices",
        "Wholesale",
        "Others",
        "New arrival",
       
    ];

    return (
        <div className="px-5 py-6">
            <h2 className=" text-black text-lg font-bold mb-6">
                Categories
            </h2>

            <div className="flex flex-col gap-2">
                {AllCategories.map((cat) => (
                    <NavLink
                        key={cat}
                        to={`/category/${encodeURIComponent(cat)}`}
                        className={({ isActive }) =>
                            `block px-4 py-3 rounded-lg text-sm font-medium transition ${
                                isActive
                                    ? "bg-green-700 text-black"
                                    : "text-black hover:bg-gray-800 hover:text-white"
                            }`
                        }
                    >
                        {cat}
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Categories;
