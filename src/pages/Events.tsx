import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Calendar, Clock, MapPin, Users, Trophy, Music,
  BookOpen, Flag, Home, ChevronRight, Sparkles
} from "lucide-react";

interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  venue: string | null;
  image_url: string | null;
  created_at: string;
}

const Events = () => {
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventsRes = await fetch('/api/events').then(r => r.json());
        setUpcomingEvents(eventsRes);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const annualCalendar = [
    { month: "April", events: [{ name: "New Academic Session Begins", date: "April 1", type: "academic" }, { name: "Earth Day Activities", date: "April 22", type: "special" }] },
    { month: "May", events: [{ name: "Summer Camp", date: "May 1-20", type: "activity" }, { name: "Summer Vacation Begins", date: "May 21", type: "holiday" }] },
    { month: "June", events: [{ name: "School Reopens", date: "June 15", type: "academic" }, { name: "International Yoga Day", date: "June 21", type: "special" }] },
    { month: "July", events: [{ name: "Van Mahotsav", date: "July 1-7", type: "special" }, { name: "Monsoon Festival", date: "July 15", type: "cultural" }] },
    { month: "August", events: [{ name: "Independence Day", date: "August 15", type: "national" }, { name: "Raksha Bandhan", date: "August 19", type: "cultural" }, { name: "Janmashtami", date: "August 26", type: "cultural" }] },
    { month: "September", events: [{ name: "Teachers' Day", date: "September 5", type: "special" }, { name: "Hindi Diwas", date: "September 14", type: "academic" }] },
    { month: "October", events: [{ name: "Gandhi Jayanti", date: "October 2", type: "national" }, { name: "Dussehra Break", date: "October 10-15", type: "holiday" }, { name: "Diwali Celebration", date: "October 28", type: "cultural" }] },
    { month: "November", events: [{ name: "Children's Day", date: "November 14", type: "special" }, { name: "Science Exhibition", date: "November 20-22", type: "academic" }] },
    { month: "December", events: [{ name: "Winter Sports Meet", date: "December 10-12", type: "sports" }, { name: "Christmas Celebration", date: "December 24", type: "cultural" }, { name: "Winter Break", date: "December 25-31", type: "holiday" }] },
    { month: "January", events: [{ name: "Annual Sports Day", date: "January 15", type: "sports" }, { name: "Republic Day", date: "January 26", type: "national" }] },
    { month: "February", events: [{ name: "PTM", date: "February 15", type: "academic" }, { name: "Annual Examinations Begin", date: "February 25", type: "academic" }] },
    { month: "March", events: [{ name: "Holi Celebration", date: "March 13", type: "cultural" }, { name: "Annual Day", date: "March 25", type: "cultural" }, { name: "Result Declaration", date: "March 31", type: "academic" }] },
  ];

  const eventCategories = [
    { name: "Academic", icon: BookOpen, count: 12, accent: "from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-400" },
    { name: "Sports", icon: Trophy, count: 8, accent: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-400" },
    { name: "Cultural", icon: Music, count: 15, accent: "from-purple-500/20 to-purple-600/5 border-purple-500/30 text-purple-400" },
    { name: "National", icon: Flag, count: 5, accent: "from-orange-500/20 to-orange-600/5 border-orange-500/30 text-orange-400" },
  ];

  const getTypeDot = (type: string) => {
    const colors: Record<string, string> = {
      academic: "bg-blue-400", sports: "bg-emerald-400", cultural: "bg-purple-400",
      national: "bg-orange-400", special: "bg-pink-400", holiday: "bg-rose-400", activity: "bg-teal-400",
    };
    return colors[type] || "bg-slate-400";
  };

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
    <Layout>
      <Helmet>
        <title>Events & Activity Calendar | Indo American School Jhajjar</title>
        <meta name="description" content="Explore upcoming events, annual sports meet, science exhibitions, and cultural programs at Indo American School Jhajjar for session 2026-27." />
        <meta name="keywords" content="Indo American School events, school calendar Jhajjar, annual sports day Jhajjar, science exhibition Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/events" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/events" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Events & Activity Calendar | Indo American School Jhajjar" />
        <meta property="og:description" content="Annual calendar, upcoming sports meets, cultural celebrations, and academic exhibitions at Indo American School Jhajjar." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/events" />
        <meta property="twitter:title" content="Events & Activity Calendar | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Upcoming events and annual calendar at Indo American School Jhajjar." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Events & Activities Calendar - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/events",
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
                  { "@type": "ListItem", "position": 2, "name": "Events", "item": "https://indoamericanjjr.com/events" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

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
            <span className="text-sky-400 font-semibold">Events</span>
          </div>
        </div>

        <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              School Calendar 2026-27
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
              Events & <span className="ice-gradient-text">Activities</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
              A vibrant calendar of academic, cultural, and sports events throughout the year.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Category Bento Strip ── */}
      <section className="relative -mt-8 z-20 pb-4">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {eventCategories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className={`rounded-2xl bg-gradient-to-b ${cat.accent} backdrop-blur-xl border p-5 text-center hover:scale-[1.03] transition-transform duration-300`}
              >
                <cat.icon className="mx-auto mb-2" size={22} />
                <p className="text-lg font-heading font-extrabold text-white">{cat.count}</p>
                <p className="text-[11px] uppercase tracking-widest text-slate-400 font-medium">{cat.name} Events</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="py-16 bg-[#070709] border-t border-white/10">
        <div className="container-custom max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
              Mark Your Calendar
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
              Upcoming <span className="ice-gradient-text">Events</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {upcomingEvents.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                  <Calendar className="text-slate-500" size={32} />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-2">No Upcoming Events</h3>
                <p className="text-slate-400 text-sm">Check back later for upcoming events and activities.</p>
              </div>
            ) : (
              upcomingEvents.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-6 hover:border-sky-400/40 hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-sky-400/15 border border-sky-400/30 flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-sky-400 text-xs font-bold uppercase">
                        {new Date(event.date).toLocaleDateString('en-IN', { month: 'short' })}
                      </span>
                      <span className="text-white text-lg font-extrabold leading-none">
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-bold text-white text-base mb-1 group-hover:text-sky-400 transition-colors line-clamp-2">
                        {event.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-2">
                        {event.time && (
                          <span className="flex items-center gap-1">
                            <Clock size={11} /> {event.time}
                          </span>
                        )}
                        {event.venue && (
                          <span className="flex items-center gap-1">
                            <MapPin size={11} /> {event.venue}
                          </span>
                        )}
                      </div>
                      {event.description && (
                        <p className="text-sm text-slate-300/70 line-clamp-2 leading-relaxed">{event.description}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── Annual Calendar ── */}
      <section className="py-16 bg-[#0A0A0C] border-t border-white/10">
        <div className="container-custom max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
              Full Year Overview
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
              Annual <span className="ice-gradient-text">Calendar</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {annualCalendar.map((month, mi) => (
              <motion.div
                key={month.month}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: mi * 0.04 }}
                className="rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-5 hover:border-sky-400/30 transition-all duration-300"
              >
                <h3 className="font-heading font-extrabold text-sky-400 text-sm uppercase tracking-wider mb-3 pb-2 border-b border-white/5">
                  {month.month}
                </h3>
                <div className="space-y-2.5">
                  {month.events.map((evt, ei) => (
                    <div key={ei} className="flex items-start gap-2.5">
                      <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${getTypeDot(evt.type)}`} />
                      <div>
                        <p className="text-sm text-white font-medium leading-snug">{evt.name}</p>
                        <p className="text-[11px] text-slate-400">{evt.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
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
              Want to Stay <span className="ice-gradient-text">Updated?</span>
            </h2>
            <p className="text-slate-400 text-sm mb-8 max-w-lg mx-auto">
              Follow us on social media or contact us for the latest updates on school events and activities.
            </p>
            <Link
              to="/contact"
              className="inline-flex px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-sky-400/25 hover:opacity-95 hover:scale-105 transition-all"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
