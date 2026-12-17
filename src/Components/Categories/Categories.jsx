import { NavLink } from "react-router";


const Categories = () => {
    const AllCategories = [
        "Combo",
        "Household Items",
        "Popular",
        "Seeds",
        "Nuts",
        "Dates",
        "Cook",
        "Wholesale",
        "Others",
        "New arrival"
    ];

    return (
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-8 py-3 overflow-x-auto whitespace-nowrap">
                {AllCategories.map((cat) => (
                    <NavLink
                        key={cat}
                        to={`/category/${encodeURIComponent(cat)}`}
                        className={({ isActive }) =>
                            `text-sm font-medium transition hover:text-green-400 ${
                                isActive ? "text-green-400" : "text-white"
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
