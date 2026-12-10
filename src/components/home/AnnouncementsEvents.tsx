import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback, memo } from "react";
import { Bell, Calendar, ChevronRight, Megaphone, Clock, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Announcement {
  id: string;
  title: string;
  description: string | null;
  type: string | null;
  urgent: boolean | null;
  created_at: string;
}

interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  venue: string | null;
  image_url: string | null;
}

const AnnouncementMarquee = memo(({ announcements, events }: { announcements: Announcement[], events: Event[] }) => {
  const [isPaused, setIsPaused] = useState(false);

  const allItems = [
    ...announcements.map(a => ({ type: 'announcement', id: a.id, title: a.title, description: a.description })),
    ...events.map(e => ({ type: 'event', id: e.id, title: e.title, description: e.description }))
  ];

  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  return (
    <div className="bg-[#070709] py-3 overflow-hidden border-y border-white/10 text-slate-200">
      <div className="container-custom flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 px-3.5 py-1 rounded-full shrink-0 shadow-md font-heading font-black">
          <Megaphone size={13} className="stroke-[2.5]" />
          <span className="text-[11px] uppercase tracking-wider">Live Circulars</span>
        </div>
        <div
          className="flex-1 overflow-hidden"
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          <div className={`flex gap-12 ${isPaused ? "" : "marquee"}`}>
            {allItems.concat(allItems).map((item, index) => (
              <span key={`${item.type}-${item.id}-${index}`} className="text-slate-300 whitespace-nowrap text-xs md:text-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-sky-400 rounded-full animate-ping"></span>
                <strong className="text-white font-semibold">{item.title}</strong>
                {item.description ? <span className="text-slate-400 font-normal">— {item.description.substring(0, 80)}...</span> : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

const AnnouncementsEvents = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [announcementsRes, eventsRes] = await Promise.all([
          fetch('/api/announcements').then(r => r.json()),
          fetch('/api/events').then(r => r.json()),
        ]);
        setAnnouncements(Array.isArray(announcementsRes) ? announcementsRes : []);
        setEvents(Array.isArray(eventsRes) ? eventsRes : []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <AnnouncementMarquee announcements={announcements} events={events} />

      <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden text-white">
        {/* Background Radial Dots & Hyper-Ice Ambient Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
        <div className="absolute top-1/4 right-10 w-[500px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[450px] h-[280px] bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Announcements Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3.5 mb-6 md:mb-8">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center shadow-lg">
                  <Bell className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white leading-tight">
                    Official <span className="ice-gradient-text">Circulars</span>
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Academic notices, board updates & directives</p>
                </div>
              </div>

              <div className="space-y-3.5 flex-1">
                {announcements.slice(0, 4).map((announcement, index) => (
                  <Link key={announcement.id} to="/announcements" className="block">
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.35, delay: index * 0.08 }}
                      className="bg-white/[0.03] backdrop-blur-xl rounded-2xl p-4 md:p-5 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all border border-white/10 hover:border-sky-400/40 hover:bg-white/[0.06] group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-3 md:gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            {announcement.urgent && (
                              <span className="px-2.5 py-0.5 bg-rose-500/20 text-rose-400 text-[10px] font-extrabold rounded-full uppercase tracking-wider border border-rose-500/40">
                                Urgent
                              </span>
                            )}
                            <span className="text-[11px] text-slate-400 font-semibold">
                              {new Date(announcement.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                          <h3 className="font-heading font-semibold text-sm sm:text-[15px] text-white group-hover:text-sky-300 transition-colors mb-1.5 leading-snug">
                            {announcement.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 leading-relaxed">{announcement.description}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors mt-1">
                          <ChevronRight className="text-slate-400 group-hover:text-slate-950 transition-colors" size={16} />
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>

              <Button asChild variant="outline" className="mt-6 w-full py-6 rounded-2xl border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-sky-400/40 text-white font-bold text-sm transition-colors">
                <Link to="/announcements">Browse All Circulars</Link>
              </Button>
            </motion.div>

            {/* Events Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mt-8 lg:mt-0 flex flex-col"
            >
              <div className="flex items-center gap-3.5 mb-6 md:mb-8">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center shadow-lg">
                  <Calendar className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white leading-tight">
                    Campus <span className="ice-gradient-text">Calendar</span>
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Upcoming competitions, celebrations & holidays</p>
                </div>
              </div>

              <div className="space-y-3.5 flex-1">
                {events.slice(0, 4).map((event, index) => (
                  <Link key={event.id} to="/events" className="block">
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.35, delay: index * 0.08 }}
                      className="bg-white/[0.03] backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all border border-white/10 hover:border-sky-400/40 hover:bg-white/[0.06] group cursor-pointer flex flex-col sm:flex-row"
                    >
                      {/* Event Image */}
                      <div className="w-full sm:w-36 h-36 sm:h-auto shrink-0 relative overflow-hidden bg-white/5">
                        <img
                          src={event.image_url ? `${event.image_url}` : "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&quality=80&format=webp"}
                          alt={event.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="flex-1 p-4 md:p-5 flex flex-col justify-center">
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-medium flex-wrap">
                          <span className="bg-sky-500/10 text-sky-400 px-2.5 py-0.5 rounded-full font-bold text-[11px] border border-sky-400/25">
                            {event.date}
                          </span>
                          {event.time && (
                            <>
                              <span className="text-white/20">•</span>
                              <span className="text-slate-400 font-semibold flex items-center gap-1">
                                <Clock size={11} />
                                {event.time}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-heading font-semibold text-sm sm:text-[15px] text-white group-hover:text-sky-300 transition-colors mb-1.5 leading-snug">
                          {event.title}
                        </h3>
                        {event.venue && (
                          <p className="text-[11px] text-slate-400 mb-2 font-medium flex items-center gap-1">
                            <MapPin size={11} className="text-sky-400" />
                            {event.venue}
                          </p>
                        )}
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{event.description}</p>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>

              <Button asChild variant="outline" className="mt-6 w-full py-6 rounded-2xl border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-sky-400/40 text-white font-bold text-sm transition-colors">
                <Link to="/events">Explore Full Events Calendar</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default memo(AnnouncementsEvents);
