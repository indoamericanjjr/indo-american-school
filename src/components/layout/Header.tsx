import { useState, useEffect, memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Facebook, Instagram, Youtube, ShieldCheck, LayoutDashboard, Users, GraduationCap, UserPlus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/optimized/indo-logo.webp";

interface NavLink {
  name: string;
  path: string;
  subLinks?: { name: string; path: string }[];
  external?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Home", path: "/" },
  {
    name: "About Us", path: "/about", subLinks: [
      { name: "Our Story", path: "/about#our-story" },
      { name: "Director's Message", path: "/about#principals-message" },
      { name: "Vision & Mission", path: "/about#vision-mission" },
      { name: "Core Values", path: "/about#core-values" },
      { name: "Mandatory Disclosures", path: "/documents" },
      { name: "Facilities", path: "/facilities" },
    ]
  },
  {
    name: "Academics", path: "/academics", subLinks: [
      { name: "Curriculum Structure", path: "/academics#curriculum-structure" },
      { name: "Special Programs", path: "/academics#special-programs" },
      { name: "Academic Achievements", path: "/academics#academic-achievements" },
      { name: "Daily Schedule", path: "/academics#daily-schedule" },
    ]
  },
  {
    name: "Admissions", path: "/admissions", subLinks: [
      { name: "Apply for Student", path: "/admissions" },
      { name: "Apply for Teacher", path: "/teacher-applications" },
    ]
  },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },

];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      // We only care if the menu is open and the click is on the backdrop
      // The backdrop has a specific z-index and fixed positioning
      const target = e.target as HTMLElement;
      if (isOpen && target.classList.contains('fixed') && target.classList.contains('inset-0')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Top Prestige Bar */}
      <div className="bg-[#0C0D11] text-slate-300 w-full relative z-40 border-b border-white/5 text-xs">
        <div className="container-custom py-1.5 sm:py-2">
          <div className="flex flex-row justify-center sm:justify-between items-center gap-2 sm:gap-4">
            {/* School Accreditations Badge */}
            <div className="hidden sm:flex items-center gap-2.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-bold text-sky-400 tracking-wider uppercase text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                CBSE Affiliated (530459)
              </span>
              <span className="text-white/20">•</span>
              <span className="text-slate-400 font-medium">Excellence in Education Since 2002</span>
            </div>

            {/* Direct Contact Links */}
            <div className="flex items-center justify-center sm:justify-end gap-4 w-full sm:w-auto py-0.5 sm:py-0">
              <a href="tel:+919813288030" className="flex items-center gap-1.5 text-slate-300 hover:text-sky-400 transition-colors group text-[11px] sm:text-xs font-medium">
                <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-sky-400/20 group-hover:text-sky-400 transition-colors">
                  <Phone size={10} />
                </div>
                <span>+91 98132 88030</span>
              </a>
              <span className="text-white/20 hidden sm:inline">|</span>
              <a href="mailto:american.indo2@gmail.com" className="hidden sm:flex items-center gap-1.5 text-slate-300 hover:text-sky-400 transition-colors group text-xs font-medium">
                <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-sky-400/20 group-hover:text-sky-400 transition-colors">
                  <Mail size={10} />
                </div>
                <span>american.indo2@gmail.com</span>
              </a>
            </div>

            {/* Location & Social Icons */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <MapPin size={12} className="text-sky-400" />
                <span>Jhajjar, Haryana</span>
              </div>
              <div className="flex items-center gap-1.5 pl-2 border-l border-white/10">
                {[
                  { icon: Facebook, href: "https://www.facebook.com/indoamericanjjr/" },
                  { icon: Instagram, href: "https://www.instagram.com/indo_american_school_jhajjar/" },
                  { icon: Youtube, href: "https://www.youtube.com/@indoamericanschooljhajjar2038" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-6 h-6 rounded-full bg-white/5 hover:bg-sky-400 hover:text-slate-950 flex items-center justify-center text-slate-300 transition-all duration-300 hover:scale-110"
                  >
                    <social.icon size={11} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Luxury Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-[#0A0A0C]/95 backdrop-blur-2xl shadow-2xl shadow-black/60 border-b border-white/10 py-1 text-white"
          : "bg-[#0A0A0C]/85 backdrop-blur-xl border-b border-white/10 py-2.5 text-white"
          }`}
      >
        <div className="w-full">
          <div className="container-custom">
            <div className="flex items-center justify-between">
              {/* Brand Logo & Title */}
              <Link to="/" className="flex items-center gap-3.5 group">
                <div className="relative flex items-center justify-center p-1 sm:p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 group-hover:border-sky-400/40 group-hover:bg-sky-400/[0.04] transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                  <img
                    src={logo}
                    alt="Indo American School"
                    loading="eager"
                    className="w-11 sm:w-14 md:w-16 h-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="block">
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-black text-lg sm:text-xl md:text-2xl text-white tracking-tight leading-none group-hover:text-sky-400 transition-colors">
                      INDO AMERICAN
                    </span>
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-sky-400/15 text-sky-400 border border-sky-400/30">
                      CBSE
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-slate-400 tracking-wide uppercase mt-0.5">
                    Senior Secondary School • Jhajjar
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => link.subLinks && setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full border-sky-400/40 text-sky-400 hover:bg-sky-400 hover:text-slate-950 font-bold transition-all shadow-sm bg-sky-400/10"
                        >
                          {link.name}
                        </Button>
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        aria-haspopup={link.subLinks ? "menu" : undefined}
                        aria-expanded={link.subLinks ? activeDropdown === link.name : undefined}
                        className={`relative px-3.5 py-2 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center gap-1 group ${location.pathname === link.path
                          ? "text-sky-400 bg-white/[0.08] shadow-sm"
                          : "text-slate-200 hover:text-sky-400 hover:bg-white/5"
                          }`}
                      >
                        {link.name}
                        {link.subLinks && (
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 opacity-60 group-hover:opacity-100 ${activeDropdown === link.name ? "rotate-180 text-sky-400" : ""}`}
                          />
                        )}
                        {location.pathname === link.path && (
                          <motion.div
                            layoutId="activeNav"
                            className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-sky-400 to-sky-200 rounded-full shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </Link>
                    )}

                    {/* Premium Glass Dropdown Menu */}
                    <AnimatePresence>
                      {link.subLinks && activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute top-[115%] left-0 bg-[#0E0F14]/95 backdrop-blur-2xl shadow-2xl rounded-2xl overflow-hidden min-w-[260px] border border-white/10 z-50 p-2.5 text-white"
                        >
                          <div className="flex flex-col gap-1">
                            {link.subLinks.map((subLink) => (
                              <Link
                                key={subLink.name}
                                to={subLink.path}
                                className="flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-xl hover:bg-white/10 text-slate-300 hover:text-sky-400 transition-all group"
                              >
                                <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 group-hover:bg-slate-950 transition-colors" />
                                </div>
                                <span className="group-hover:text-sky-400 transition-colors">
                                  {subLink.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>

              {/* Quick Actions & Mobile Toggle */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Admission 2026-27 Prismatic Button */}
                <Button
                  asChild
                  className="hidden sm:inline-flex bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-white hover:to-sky-300 text-slate-950 font-black rounded-full px-5 py-2 shadow-lg shadow-sky-400/20 hover:shadow-sky-400/35 transition-all duration-300 hover:scale-105 text-xs uppercase tracking-wider"
                >
                  <Link to="/admissions">
                    Admissions 2026-27
                  </Link>
                </Button>

                {/* Mobile Menu Button */}
                <button
                  className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label={isOpen ? "Close navigation" : "Open navigation"}
                >
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <X size={20} className="text-white" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Menu size={20} className="text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Modern High-End Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Ultra Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Sliding Drawer Content */}
            <motion.div
              initial={{ x: "100%", borderTopLeftRadius: "2rem", borderBottomLeftRadius: "2rem" }}
              animate={{ x: 0, borderTopLeftRadius: "0rem", borderBottomLeftRadius: "0rem" }}
              exit={{ x: "100%", borderTopLeftRadius: "2rem", borderBottomLeftRadius: "2rem" }}
              transition={{ duration: 0.4, type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm sm:max-w-md bg-[#0A0A0C] text-white shadow-2xl z-[70] lg:hidden flex flex-col border-l border-white/10 h-[100dvh] overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-[#070709]">
                <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                  <div className="p-1.5 bg-white/[0.03] rounded-xl border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] flex items-center justify-center">
                    <img src={logo} alt="Indo American Logo" className="w-8 h-8 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]" />
                  </div>
                  <div>
                    <span className="text-base font-extrabold text-white font-heading">
                      INDO AMERICAN
                    </span>
                    <span className="block text-[10px] font-bold text-sky-400 tracking-widest uppercase">
                      Jhajjar • CBSE 530459
                    </span>
                  </div>
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-sky-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable Navigation Area */}
              <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4 sm:p-6 space-y-2 pb-8 touch-pan-y overscroll-none">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + (index * 0.05) }}
                    className="space-y-1"
                  >
                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white shadow-md active:scale-[0.98] transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-sky-400/15 text-sky-400 flex items-center justify-center backdrop-blur-sm">
                            <ShieldCheck size={18} />
                          </div>
                          <span className="font-semibold">{link.name}</span>
                        </div>
                        <span className="text-[10px] bg-sky-400 text-slate-950 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold shadow-sm">Portal</span>
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between w-full p-4 rounded-2xl transition-all active:scale-[0.98] border ${location.pathname === link.path
                          ? "bg-sky-400/15 border-sky-400/35 text-sky-400 shadow-lg shadow-sky-400/10"
                          : "bg-white/[0.03] border-white/10 text-slate-200 hover:border-sky-400/30 hover:bg-white/5"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${location.pathname === link.path ? "bg-sky-400 text-slate-950" : "bg-white/5 text-slate-400"}`}>
                            {link.name === "Home" && <LayoutDashboard size={16} />}
                            {link.name === "About Us" && <Users size={16} />}
                            {link.name === "Academics" && <GraduationCap size={16} />}
                            {link.name === "Admissions" && <UserPlus size={16} />}
                            {link.name === "Gallery" && <MapPin size={16} />}
                            {link.name === "Contact" && <Phone size={16} />}
                          </div>
                          <span className="font-semibold text-[15px]">{link.name}</span>
                        </div>
                        {location.pathname === link.path && (
                          <div className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                        )}
                      </Link>
                    )}

                    {/* Highly Designed nested links representation */}
                    {link.subLinks && (
                      <div className="pl-12 pr-2 py-2 space-y-1">
                        {link.subLinks.map((subLink, subIndex) => (
                          <motion.div
                            key={subLink.name}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + (index * 0.05) + (subIndex * 0.03) }}
                          >
                            <Link
                              to={subLink.path}
                              onClick={() => setIsOpen(false)}
                              className={`block w-full text-left py-2 px-3 rounded-xl text-[13px] font-medium transition-colors ${location.pathname + location.hash === subLink.path
                                ? "bg-white/10 text-sky-400 font-bold"
                                : "text-slate-400 hover:text-sky-400 hover:bg-white/5"
                                }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className={`w-1.5 h-1.5 rounded-full ${location.pathname + location.hash === subLink.path ? "bg-sky-400" : "bg-white/20"}`}></span>
                                {subLink.name}
                              </span>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Drawer Footer CTA */}
              <div className="p-4 sm:p-6 bg-[#070709] border-t border-white/10">
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-white hover:to-sky-300 text-slate-950 font-black py-6 rounded-2xl shadow-lg shadow-sky-400/25 text-base"
                >
                  <Link onClick={() => setIsOpen(false)} to="/admissions">Apply For Admissions 2026-27</Link>
                </Button>

                <div className="flex items-center justify-center gap-6 mt-5">
                  <a href="tel:+919813288030" className="flex flex-col items-center gap-1 text-slate-400 hover:text-sky-400 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-0.5"><Phone size={16} className="text-sky-400" /></div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Call</span>
                  </a>
                  <a href="mailto:american.indo2@gmail.com" className="flex flex-col items-center gap-1 text-slate-400 hover:text-sky-400 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-0.5"><Mail size={16} className="text-sky-400" /></div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Email</span>
                  </a>
                  <a href="https://maps.google.com/?q=Indo+American+School+Jhajjar" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-slate-400 hover:text-sky-400 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-0.5"><MapPin size={16} className="text-sky-400" /></div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Map</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default memo(Header);
