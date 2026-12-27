import { useEffect, useRef, useState } from "react";
import fimg from "../../../assets/fimg.jpeg";
import { FaLocationArrow } from "react-icons/fa";
import { useLocation } from "react-router";

const WHATSAPP_NUMBER = "8801400104505";


const Feedback = () => {
    const [message, setMessage] = useState("");

    const sectionRef = useRef(null);
    const { hash, key } = useLocation();

    useEffect(() => {
        if (hash === "#contact") {
            sectionRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [hash, key]);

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
            <div className="flex-1 p-10">
                <h1 className="text-2xl mb-5 sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight tracking-tight max-w-xl">
                    We provide great on time services to our valuable customers.
                </h1>
                <p className="text-sm sm:text-base text-white max-w-lg leading-relaxed">
                    Have a question about an order, bulk pricing, or fresh stock availability? Reach out to our team anytime for a quick response.
                </p>

                <form
                    onSubmit={handleWhatsAppRedirect}
                    className="mt-5  sm:flex-row items-stretch sm:items-center gap-2.5 max-w-lg"
                >
                    
<textarea
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    placeholder="Write your message..."
    rows={5}
    className="flex-1 w-full h-36 px-4 py-3 text-sm text-slate-800 bg-white border border-slate-300 rounded-lg resize-none overflow-y-auto focus:outline-none focus:border-[#197838] focus:ring-2 focus:ring-green-100"
/>

                    <button
                        type="submit"
                        className="btn w-full mt-5 bg-[#197838] hover:bg-black text-white border-none rounded-full"
                    >
                        Submit<FaLocationArrow />


                    </button>
                </form>
            </div>

            {/* right */}
            <div className="flex-1 hidden md:block">
                <img src={fimg} alt="" />
            </div>
            <div ref={sectionRef} id="contact" className="flex items-center bg-[#9DCB7B] scroll-mt-20"></div>
        </div>
        
    );
};

export default Feedback;
