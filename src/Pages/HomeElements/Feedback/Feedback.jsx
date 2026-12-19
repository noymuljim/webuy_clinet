import { useState } from "react";
import fimg from "../../../assets/fimg.jpeg";
import { FaLocationArrow } from "react-icons/fa";

const WHATSAPP_NUMBER = "8801400104505";


const Feedback = () => {
    const [message, setMessage] = useState("");

    const handleWhatsAppRedirect = (e) => {
        e.preventDefault();
        const trimmed = message.trim();
        const url = trimmed
            ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(trimmed)}`
            : `https://wa.me/${WHATSAPP_NUMBER}`;

        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="flex items-center bg-[#9DCB7B]">
            {/* left */}
            <div className="flex-2 p-10">
                <h1 className="text-2xl mb-5 sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight tracking-tight max-w-xl">
                    We provide great on time services to our valuable customers.
                </h1>
                <p className="text-sm sm:text-base text-white max-w-lg leading-relaxed">
                    Have a question about an order, bulk pricing, or fresh stock availability? Reach out to our team anytime for a quick response.
                </p>

                <form
                    onSubmit={handleWhatsAppRedirect}
                    className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-lg"
                >
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message..."
                        className="flex-1 px-4 py-2.5 text-sm text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#197838]"
                    />
                    <button
                        type="submit"
                        className="btn bg-[#197838] hover:bg-[#3DA25E] text-white border-none rounded-full"
                    >
                        Submit<FaLocationArrow/>


                    </button>
                </form>
            </div>

            {/* right */}
            <div className="flex-1 hidden md:block">
                <img src={fimg} alt="" />
            </div>
        </div>
    );
};

export default Feedback;
