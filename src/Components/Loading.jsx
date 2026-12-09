import logo from "../assets/slogo.png"

const logoSrc = typeof logo === "string" ? logo : logo.src;

const layers = {
    top: { clipPath: "inset(0 0 24% 0)", animation: "w-breathe 1.8s ease-in-out infinite" },
    leftDot: { clipPath: "inset(76% 35% 0 0)", animation: "wheel-bounce 1.2s ease-in-out infinite" },
    rightDot: { clipPath: "inset(76% 0 0 65%)", animation: "wheel-bounce 1.2s ease-in-out 0.25s infinite" },
};

const Loading = ({ text = "Loading" }) => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
        >
            <style>{`
                @keyframes w-breathe {
                    0%, 100% { transform: scale(1) rotate(0deg); }
                    25% { transform: scale(1.06) rotate(-2deg); }
                    75% { transform: scale(1.06) rotate(2deg); }
                }
                @keyframes wheel-bounce {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-10px) scale(1.15); }
                }
                @keyframes shine {
                    0% { transform: translateX(-120%) skewX(-20deg); }
                    60%, 100% { transform: translateX(260%) skewX(-20deg); }
                }
                @keyframes letter-wave {
                    0%, 60%, 100% { transform: translateY(0); opacity: .5; }
                    30% { transform: translateY(-6px); opacity: 1; }
                }
                @keyframes bar-slide {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(250%); }
                }
            `}</style>

            {/* ring + logo */}
            <div className="relative flex h-48 w-48 items-center justify-center">
                <span className="absolute h-full w-full animate-ping rounded-full bg-sky-200 opacity-30" />
                <span className="absolute h-full w-full animate-spin rounded-full border-4 border-gray-100 border-t-sky-500 border-r-yellow-400 border-b-green-500 border-l-red-500" />

                {/* animated original PNG */}
                <div className="relative z-10 w-28" style={{ aspectRatio: "244 / 172" }}>
                    {Object.entries(layers).map(([key, style]) => (
                        <img
                            key={key}
                            src={logoSrc}
                            alt={key === "top" ? "Logo" : ""}
                            aria-hidden={key !== "top"}
                            draggable={false}
                            className="absolute inset-0 h-full w-full object-contain"
                            style={style}
                        />
                    ))}

                    {/* shine sweep */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                        <div
                            className="h-full w-1/4 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                            style={{ animation: "shine 2.2s ease-in-out infinite" }}
                        />
                    </div>
                </div>
            </div>

            {/* loading text */}
            <p className="mt-8 flex items-end text-lg font-semibold tracking-widest text-gray-700">
                {[...text, ".", ".", "."].map((char, i) => (
                    <span
                        key={i}
                        className="inline-block whitespace-pre"
                        style={{
                            animation: "letter-wave 1.4s ease-in-out infinite",
                            animationDelay: `${i * 100}ms`,
                        }}
                    >
                        {char}
                    </span>
                ))}
            </p>

            {/* progress bar */}
            <div className="mt-4 h-1.5 w-40 overflow-hidden rounded-full bg-gray-100">
                <div
                    className="h-full w-2/5 rounded-full bg-gradient-to-r from-sky-500 via-yellow-400 to-green-500"
                    style={{ animation: "bar-slide 1.2s ease-in-out infinite" }}
                />
            </div>

            <span className="sr-only">{text}</span>
        </div>
    );
};

export default Loading;