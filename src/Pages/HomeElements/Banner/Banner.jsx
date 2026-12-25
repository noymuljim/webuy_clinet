import { Link } from "react-router";
import { FiArrowRight,  FiTag,  } from "react-icons/fi";
import bghero from "../../../assets/hbg1.jpeg";
import imghero from "../../../assets/bg2.png";
import logo from "../../../assets/slogo.png"

const Banner = () => {
    return (
        <section className="relative overflow-hidden bg-white">
            {/* Background image (your bg1.jpeg) */}
            <img
                src={bghero}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 text-center sm:px-8 md:grid-cols-12 md:py-14 md:text-left lg:px-12 lg:py-16">
                {/* Left Column: Pill Badge, Two-Tone Headline, Subtitle, Dual CTAs & 3 Feature Highlights */}
                <div className="flex flex-col items-center space-y-5 md:col-span-6 md:items-start lg:col-span-6">
                    {/* Top Pill Badge */}
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold  text-black">
                        <img className="relative z-10 h-5 w-5 animate-slide-x object-contain" src={logo} alt="" />

                        <span/>
                       
                        এক ক্লিকেই মাসের বাজার
                    </span>

                    {/* Two-Tone Headline (your Bengali & English value text) */}
                    <h1 className="text-4xl font-semibold">
                        
                        
                            Save <span className="font-extrabold text-6xl text-green-700 italic">90% </span> Of Your মূল্যবান সময়, সাথে <span className="font-extrabold text-6xl italic text-green-700">15%</span> কষ্টের টাকা
                      
                    </h1>

                  <p>সময় বাঁচান, সাশ্রয় করুন। সব নিত্যপণ্য এখন হাতের মুঠোয় WeBuy এর সাথে ।</p>
                   
                    {/* Dual Action Buttons */}
                    <div className="flex w-full flex-col items-center gap-3 pt-1 sm:w-auto sm:flex-row">
                        <Link
                            to="/category/All%20product"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#469808] hover:bg-black px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#197838]/20 transition hover:bg-[#14632e] active:scale-[0.99] sm:w-auto"
                        >
                            <span>See All Items</span>
                            <FiArrowRight className="h-4 w-4" />
                        </Link>

                        <Link
                            to="/category/Special%20Offer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs transition hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-[#197838] sm:w-auto"
                        >
                            <span>Today's Offer</span>
                            <FiTag className="h-4 w-4 text-[#197838]" />
                        </Link>
                    </div>

                   
                </div>

                {/* Right Column: Hero Product Image + Circular Offer Badge */}
                <div className="relative flex items-center justify-center md:col-span-6 md:justify-end lg:col-span-6">
                    <div className="relative inline-flex items-center justify-center">
                        {/* Floating Circular Discount Badge (matches "UP TO 50% OFF" badge) */}
                        <div className="absolute left-0 top-1/2 z-20 flex h-20 w-20 -translate-x-2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-emerald-100 bg-white/95 text-center shadow-lg backdrop-blur-xs sm:h-24 sm:w-24 sm:-translate-x-4">
                            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                                SAVE UP TO
                            </span>
                            <span className="text-xl font-extrabold leading-tight text-[#197838] sm:text-2xl">
                                15%
                            </span>
                            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                                OFF
                            </span>
                        </div>

                        <img
                            src={imghero}
                            alt="WeBuy Fresh Groceries"
                            className="max-h-64 w-auto object-contain drop-shadow-[0_20px_30px_rgba(15,23,42,0.14)] sm:max-h-80 lg:max-h-[400px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
