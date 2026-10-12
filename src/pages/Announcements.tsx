import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Megaphone, Calendar, AlertTriangle, Info, BookOpen, Users, Bell, Home, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

interface Announcement {
  id: string;
  title: string;
  description: string | null;
  type: string | null;
  urgent: boolean | null;
  created_at: string;
}

const Announcements = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "urgent" | "general">("all");

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('/api/announcements');
      if (response.ok) {
        const data = await response.json();
        setAnnouncements(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
    setLoading(false);
  };

  const getTypeIcon = (type: string | null) => {
    switch (type) {
      case 'academic': return BookOpen;
      case 'admission': return Users;
      default: return Bell;
    }
  };

  const getTypeAccent = (type: string | null) => {
    switch (type) {
      case 'academic': return 'from-blue-500/20 to-blue-600/5 border-blue-500/30';
      case 'admission': return 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/30';
      case 'holiday': return 'from-rose-500/20 to-rose-600/5 border-rose-500/30';
      default: return 'from-sky-500/20 to-sky-600/5 border-sky-400/30';
    }
  };

  const getTypeIconColor = (type: string | null) => {
    switch (type) {
      case 'academic': return 'text-blue-400';
      case 'admission': return 'text-emerald-400';
      case 'holiday': return 'text-rose-400';
      default: return 'text-sky-400';
    }
  };

  const urgentAnnouncements = announcements.filter(a => a.urgent);
  const generalAnnouncements = announcements.filter(a => !a.urgent);

  const displayedAnnouncements = activeTab === "all"
    ? announcements
    : activeTab === "urgent"
      ? urgentAnnouncements
      : generalAnnouncements;

  const tabs = [
    { key: "all" as const, label: "All Notices", count: announcements.length },
    { key: "urgent" as const, label: "Urgent", count: urgentAnnouncements.length },
    { key: "general" as const, label: "General", count: generalAnnouncements.length },
  ];

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-[#0A0A0C] flex items-center justify-center">
          <div className="animate-spin w-10 h-10 border-4 border-sky-400 border-t-transparent rounded-full"></div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Latest Announcements & Notices | Indo American School Jhajjar</title>
        <meta name="description" content="Stay updated with official announcements, exam circulars, holiday notices, and urgent news from Indo American School Jhajjar." />
        <meta name="keywords" content="Indo American School announcements, school notices Jhajjar, school circulars Jhajjar, IAS Jhajjar news" />
        <link rel="canonical" href="https://indoamericanjjr.com/announcements" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/announcements" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Latest Announcements & Notices | Indo American School Jhajjar" />
        <meta property="og:description" content="Stay updated with official school circulars and announcements from Indo American School Jhajjar." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/announcements" />
        <meta property="twitter:title" content="Latest Announcements & Notices | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Stay updated with official school circulars from Indo American School Jhajjar." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Announcements & Notices - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/announcements",
                "publisher": {
                  "@type": "School",
                  "name": "Indo American School Jhajjar",
                  "logo": "https://indoamericanjjr.com/indo-logo.png"
                }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://indoamericanjjr.com/" },
                  { "@type": "ListItem", "position": 2, "name": "Announcements", "item": "https://indoamericanjjr.com/announcements" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        {/* ── Hero Section ── */}
        <section className="relative min-h-[42vh] md:min-h-[48vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-16">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Breadcrumb */}
          <div className="absolute top-6 left-4 md:left-8 z-10">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/70 text-xs font-medium">
              <Link to="/" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                <Home size={13} />
                <span>Home</span>
              </Link>
              <ChevronRight size={13} className="text-white/40" />
              <span className="text-sky-400 font-semibold">Announcements</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                Official Notices • Circulars & Updates
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
                School <span className="ice-gradient-text">Announcements</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
                Stay informed with the latest news, urgent notices, and important updates from Indo American School.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Bento-strip stats ── */}
        <section className="relative -mt-8 z-20 pb-4">
          <div className="container-custom max-w-5xl mx-auto">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Total Notices", value: announcements.length.toString(), icon: Megaphone },
                { label: "Urgent", value: urgentAnnouncements.length.toString(), icon: AlertTriangle },
                { label: "General", value: generalAnnouncements.length.toString(), icon: Bell },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-4 text-center"
                >
                  <s.icon className="mx-auto mb-2 text-sky-400" size={20} />
                  <p className="text-2xl font-heading font-extrabold text-white">{s.value}</p>
                  <p className="text-[11px] uppercase tracking-widest text-slate-400 font-medium">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Tab Navigation + Announcements Grid ── */}
        <section className="py-16 bg-[#070709] border-t border-white/10">
          <div className="container-custom max-w-6xl mx-auto">
            {/* Tabs */}
            <div className="flex items-center justify-center gap-2 mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    activeTab === tab.key
                      ? "bg-gradient-to-r from-sky-400 to-sky-300 text-slate-950 font-bold shadow-lg shadow-sky-400/25"
                      : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10"
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.key ? "bg-slate-950/20 text-slate-950 font-bold" : "bg-white/10 text-slate-400"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Announcements Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedAnnouncements.length === 0 ? (
                <div className="col-span-full text-center py-20">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                    <Megaphone className="text-slate-500" size={32} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">No Announcements Yet</h3>
                  <p className="text-slate-400 text-sm">Check back later for updates and notices.</p>
                </div>
              ) : (
                displayedAnnouncements.map((announcement, i) => {
                  const IconComponent = getTypeIcon(announcement.type);
                  return (
                    <motion.div
                      key={announcement.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className={`group relative rounded-2xl bg-gradient-to-b ${getTypeAccent(announcement.type)} backdrop-blur-xl border p-6 hover:scale-[1.02] transition-all duration-300 ${
                        announcement.urgent ? 'ring-1 ring-rose-500/40' : ''
                      }`}
                    >
                      {/* Urgent badge */}
                      {announcement.urgent && (
                        <div className="absolute -top-2.5 right-4 px-3 py-0.5 bg-rose-500 text-white text-[10px] uppercase tracking-widest font-bold rounded-full flex items-center gap-1.5 shadow-lg shadow-rose-500/30">
                          <AlertTriangle size={10} />
                          Urgent
                        </div>
                      )}

                      <div className="flex items-start gap-4 mb-4">
                        <div className={`w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 ${getTypeIconColor(announcement.type)}`}>
                          <IconComponent size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-heading font-bold text-white text-base leading-snug mb-1 line-clamp-2 group-hover:text-sky-400 transition-colors">
                            {announcement.title}
                          </h3>
                          {announcement.type && (
                            <span className="inline-block px-2 py-0.5 rounded-full bg-white/5 text-[10px] uppercase tracking-wider text-slate-400 font-semibold capitalize">
                              {announcement.type}
                            </span>
                          )}
                        </div>
                      </div>

                      {announcement.description && (
                        <p className="text-sm text-slate-300/80 leading-relaxed mb-4 line-clamp-3">
                          {announcement.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-xs text-slate-400 pt-3 border-t border-white/5">
                        <Calendar size={13} />
                        {new Date(announcement.created_at).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 bg-gradient-to-br from-[#070709] via-[#0A0A0C] to-[#121217] border-t border-white/10">
          <div className="container-custom text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Sparkles className="mx-auto mb-4 text-sky-400" size={28} />
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white mb-3">
                Stay <span className="ice-gradient-text">Connected</span>
              </h2>
              <p className="text-slate-400 text-sm mb-8 max-w-lg mx-auto">
                Never miss an important announcement. Follow us for real-time updates and school circulars.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-sky-400/25 hover:opacity-95 hover:scale-105 transition-all"
                >
                  Contact School
                </Link>
                <Link
                  to="/events"
                  className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
                >
                  View Events
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Announcements;
