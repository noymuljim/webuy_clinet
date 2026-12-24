import { FaFacebookF, FaWhatsapp } from "react-icons/fa";

const FloatingSocial = () => (
    <div className="fixed bottom-30 right-5 z-40 flex flex-col gap-3">
        <a
            href="https://www.facebook.com/Grpcery/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook page"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-lg transition hover:scale-110"
        >
            <FaFacebookF size={22} />
        </a>

        <a
            href="https://wa.me/8801733758571"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
        >
            <FaWhatsapp size={26} />
        </a>
    </div>
);

export default FloatingSocial;