
import { NavLink } from "react-router";
const CardItem = ({ product }) => {
    return (
        <NavLink
            to={`/details/${product._id}`}
            className="block group h-full"
        >
            <div className="h-full border bg-white border-gray-200 rounded-xl p-3 hover:shadow-lg transition">

                <div className="overflow-hidden rounded-lg">
                    <img
                        src={product.photo}
                        alt={product.name}
                        className="w-full h-36 md:h-40 object-cover
        transition-transform duration-300 ease-in-out
        group-hover:scale-105"
                    />
                </div>

                <div className="mt-3">
                    <h2 className="font-semibold text-sm md:text-base text-gray-800 group-hover:text-[#197838] transition line-clamp-2 min-h-10">
                        {product.name}
                    </h2>

                    <p className="text-green-600 font-bold mt-2">
                        ৳{product.price}
                    </p>
                </div>
                <button className="btn w-full mt-2 bg-[#8fbb6d] hover:bg-[#65993c] text-white rounded-3xl">Select amount</button>
            </div>
        </NavLink>
    );
};

export default CardItem;
