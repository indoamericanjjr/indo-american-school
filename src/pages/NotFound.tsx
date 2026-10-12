import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, BookOpen, Phone, GraduationCap, Camera, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const quickLinks = [
    { to: "/academics", icon: BookOpen, label: "Academics" },
    { to: "/facilities", icon: GraduationCap, label: "Facilities" },
    { to: "/admissions", icon: Users, label: "Admissions" },
    { to: "/gallery", icon: Camera, label: "Gallery" },
    { to: "/contact", icon: Phone, label: "Contact Us" },
  ];

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center bg-[#0A0A0C] px-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto relative z-10">
          {/* Big 404 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-6"
          >
            <h1 className="text-[120px] md:text-[160px] font-heading font-extrabold leading-none ice-gradient-text tracking-tighter">
              404
            </h1>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white mb-3">
              Page Not Found
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
              The page you're looking for doesn't exist or may have been moved. Let's get you back on track.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-sky-400/25 hover:opacity-95 transition-all"
            >
              <Home size={16} />
              Return to Home
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              <BookOpen size={16} />
              About Us
            </Link>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-6"
          >
            <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">Explore Our School</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center gap-2.5 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <link.icon size={16} className="text-sky-400 group-hover:scale-110 transition-transform" />
                  <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{link.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
