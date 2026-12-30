import logo from "../../assets/slogo.png";
import fbg from "../../assets/fbg.jpeg";
import cod from "../../assets/cod.png";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail, FiChevronRight } from "react-icons/fi";
import { Link, NavLink } from "react-router";

const quickLinks = [
  { label: "Store", to: "/store" },
  { label: "My Account", to: "/my-account" },
  { label: "About us", to: "/about" },
  { label: "Contact us", to: "/#contact" },
];

const usefulLinks = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms and conditions", to: "/terms" },
  { label: "Return policy", to: "/return_policy" },
  { label: "Order Cancellation", to: "/cancel" },
  { label: "Shipping & delivery", to: "/shipping" },
];

const linkClass =
  "group inline-flex items-center gap-1.5 w-fit rounded-md text-slate-600 transition-all duration-200 hover:text-[#197838] hover:translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DA25E]";

const navLinkClass = ({ isActive }) =>
  `${linkClass} ${isActive ? "font-semibold text-[#197838]" : ""}`;

const socialClass =
  "flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent hover:text-white hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DA25E]";

const LinkList = ({ title, items }) => (
  <nav aria-label={title}>
    <h6 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900">
      {title}
    </h6>
    <ul className="flex flex-col gap-2.5 text-sm">
      {items.map(({ label, to }) => (
        <li key={to}>
          {(() => {
            const content = (
              <>
                <FiChevronRight
                  size={14}
                  className="text-slate-400 transition-colors group-hover:text-[#3DA25E]"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </>
            );

            return to.includes("#") ? (
              <Link to={to} className={linkClass}>{content}</Link>
            ) : (
              <NavLink to={to} className={navLinkClass}>{content}</NavLink>
            );
          })()}
        </li>
      ))}
    </ul>
  </nav>
);

const Footer = () => {
  return (
    <footer className="relative mt-8 overflow-hidden bg-slate-50 text-slate-600 font-sans border-t border-slate-200/80">
      {/* Top Emerald Accent Line */}
      <div className="relative z-10 w-full h-1 bg-gradient-to-r from-transparent via-[#3DA25E] to-transparent" />

      {/* Background Image + Soft Overlay for Text Readability */}
      <img
        src={fbg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/60"
      />

      {/* Main Columns */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-14 text-center justify-items-center sm:grid-cols-2 sm:text-left sm:justify-items-start lg:grid-cols-12 lg:px-10">
        {/* Brand & Contact */}
        <aside className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Logo and Brand */}
          <div className="flex items-center justify-center gap-3.5 lg:justify-start">
            <img
              className="h-12 w-auto object-contain"
              src={logo}
              alt="We Buy Ltd. logo"
            />

            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                We Buy Ltd.
              </h2>
              <span className="inline-block text-[11px] font-semibold ">
                এক ক্লিকেই মাসের বাজার
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
            We Sell All Kind Of Daily groceries in cheap rate.
          </p>

          {/* Contact Information */}
          <address className="mt-6 flex flex-col items-center gap-3 text-sm not-italic lg:items-start">
            <p className="flex items-start gap-3 text-slate-700">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#197838] border border-emerald-200/70">
                <FiMapPin size={14} aria-hidden="true" />
              </span>
              <span className="pt-0.5">
                Gulbadan supermarket, Moulvibazar, Dhaka.
              </span>
            </p>

            <a
              href="tel:+8801925837424"
              className="group inline-flex w-fit items-center gap-3 text-slate-700 transition-colors hover:text-[#197838]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#197838] border border-emerald-200/70 transition-colors group-hover:bg-[#3DA25E] group-hover:text-white">
                <FiPhone size={14} aria-hidden="true" />
              </span>
              <span>+88 01925-837424</span>
            </a>

            <a
              href="mailto:Info@webuyltd.com"
              className="group inline-flex w-fit items-center gap-3 text-slate-700 transition-colors hover:text-[#197838]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#197838] border border-emerald-200/70 transition-colors group-hover:bg-[#3DA25E] group-hover:text-white">
                <FiMail size={14} aria-hidden="true" />
              </span>
              <span>Info@webuyltd.com</span>
            </a>
          </address>

          {/* Social Links */}
          <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
            <a
              href="https://www.facebook.com/Grpcery"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`${socialClass} hover:bg-[#1877F2]`}
            >
              <FaFacebookF size={15} />
            </a>

            <a
              href="https://wa.me/8801400104505"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`${socialClass} hover:bg-[#25D366]`}
            >
              <FaWhatsapp size={17} />
            </a>
          </div>
        </aside>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <LinkList title="Quick Links" items={quickLinks} />
        </div>

        {/* Useful Links */}
        <div className="lg:col-span-3">
          <LinkList title="Useful links" items={usefulLinks} />
        </div>

        {/* Payment Method */}
        <div className="lg:col-span-2">
          <h6 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-900">
            Payment
          </h6>
          <div className="">
            <img src={cod} alt="" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 bg-slate-950 border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs sm:text-sm text-slate-300 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} We Buy Ltd. All rights reserved.</p>
          <a
            href="https://noymul-jim.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors"
          >
            Designed &amp; Developed by <span className="font-medium text-white">Noymul Jim</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
