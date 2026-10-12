import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowUp, Heart } from "lucide-react";
import logo from "@/assets/optimized/indo-logo.webp";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#08080A] text-slate-200 relative overflow-hidden border-t border-white/10">
      {/* Decorative Radial Ambient Glows */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Grid */}
      <div className="container-custom pt-16 md:pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-14">
          {/* Institutional Identity */}
          <div className="flex flex-col space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="p-2 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] hover:border-sky-400/40 hover:bg-sky-400/[0.04] transition-all duration-300">
                <img
                  src={logo}
                  alt="Indo American School Logo"
                  loading="lazy"
                  className="w-14 h-14 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                />
              </div>
              <div>
                <h3 className="font-heading text-lg md:text-xl font-extrabold text-white leading-tight tracking-tight">
                  INDO AMERICAN
                </h3>
                <p className="text-xs font-bold text-sky-400 tracking-wider uppercase mt-0.5">
                  Senior Secondary School
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed pr-2">
              Haryana's premier CBSE-affiliated co-educational senior secondary institution. Inspiring intellectual rigor, moral integrity, and global leadership since 2002.
            </p>

            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
              <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span>CBSE Affiliation: <strong className="text-white">530459</strong></span>
            </div>

            {/* Social Channels */}
            <div className="flex gap-2.5 pt-1">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/indoamericanjjr/" },
                { Icon: Instagram, href: "https://www.instagram.com/indo_american_school_jhajjar/" },
                { Icon: Youtube, href: "https://www.youtube.com/@indoamericanschooljhajjar2038" },
              ].map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/5 hover:bg-sky-400 hover:text-slate-950 rounded-xl border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Academic Portals & Exploration */}
          <div className="flex flex-col space-y-4">
            <div>
              <h4 className="font-heading text-base font-bold text-white tracking-wide uppercase text-xs">
                Academics & Campus
              </h4>
              <div className="w-8 h-0.5 bg-sky-400 rounded-full mt-2" />
            </div>
            <ul className="space-y-2.5">
              {[
                { name: "About IAS Legacy", path: "/about" },
                { name: "Curriculum & Streams", path: "/academics" },
                { name: "STEM & Robotics Labs", path: "/facilities" },
                { name: "Sports Infrastructure", path: "/facilities#sports" },
                { name: "Campus Photo Gallery", path: "/gallery" },
                { name: "Events & Annual Day", path: "/events" },
                { name: "Latest Announcements", path: "/announcements" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-sky-400 text-sm font-medium flex items-center gap-2 transition-all duration-200 group"
                  >
                    <span className="w-1.5 h-1.5 bg-sky-400/40 rounded-full group-hover:bg-sky-400 transition-colors" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions & Compliance */}
          <div className="flex flex-col space-y-4">
            <div>
              <h4 className="font-heading text-base font-bold text-white tracking-wide uppercase text-xs">
                Admissions & Compliance
              </h4>
              <div className="w-8 h-0.5 bg-sky-400 rounded-full mt-2" />
            </div>
            <ul className="space-y-2.5">
              {[
                { name: "Online Admission 2026-27", path: "/admissions" },
                { name: "Fee Structure & Guidelines", path: "/documents" },
                { name: "CBSE Mandatory Disclosures", path: "/documents" },
                { name: "Faculty Recruitment / Careers", path: "/teacher-applications" },
                { name: "Safety & Fire NOCs", path: "/documents" },
                { name: "School Transport Routes", path: "/facilities#transport" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-sky-400 text-sm font-medium flex items-center gap-2 transition-all duration-200 group"
                  >
                    <span className="w-1.5 h-1.5 bg-sky-400/40 rounded-full group-hover:bg-sky-400 transition-colors" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School Campus & Reach */}
          <div className="flex flex-col space-y-4">
            <div>
              <h4 className="font-heading text-base font-bold text-white tracking-wide uppercase text-xs">
                Campus Location
              </h4>
              <div className="w-8 h-0.5 bg-sky-400 rounded-full mt-2" />
            </div>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin size={18} className="text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  Agrasen Chowk / Talao Road, Jhajjar, Haryana — 124103
                </span>
              </li>
              <li>
                <a href="tel:+919813288030" className="flex items-center gap-3 text-slate-400 hover:text-sky-400 transition-colors group">
                  <Phone size={18} className="text-sky-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">+91 98132 88030</span>
                </a>
              </li>
              <li>
                <a href="mailto:american.indo2@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-sky-400 transition-colors group break-all">
                  <Mail size={18} className="text-sky-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>american.indo2@gmail.com</span>
                </a>
              </li>
            </ul>

            {/* School Hours Pill */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Class Timings</span>
                <span className="text-sky-400 font-bold">8:00 AM – 2:30 PM</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-white/5">
                <span className="text-slate-400 font-medium">Office Desk</span>
                <span className="text-slate-200 font-semibold">9:00 AM – 4:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-white/10 bg-[#050507] py-4">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="font-medium text-center sm:text-left">
            © 2026 Indo American School Jhajjar. All rights reserved.
          </p>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link to="/privacy" className="hover:text-sky-400 transition-colors">Privacy Policy</Link>
            <span className="text-white/20">•</span>
            <Link to="/terms" className="hover:text-sky-400 transition-colors">Terms of Service</Link>
            <span className="text-white/20">•</span>
            <Link to="/documents" className="hover:text-sky-400 transition-colors">Mandatory Disclosures</Link>
            <span className="text-white/20">•</span>
            <Link to="/admin" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors font-semibold">
              Staff Portal
            </Link>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-sky-400 hover:text-slate-950 border border-white/10 flex items-center justify-center transition-all duration-300"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

