import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, memo } from "react";
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Microscope,
  Monitor,
  BookOpen,
  Dumbbell,
  Palette,
  Bus,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const library = "/uploads/library.jpg";

const facilities = [
  {
    icon: Microscope,
    title: "Science Labs",
    description: "Fully equipped Physics, Chemistry, and Biology laboratories with advanced apparatus.",
    image: "/uploads/240_F_409195861_3JFdY7kvxO5GFV2zsrvlXEv5p6dYHBpB.jpg",
  },
  {
    icon: Monitor,
    title: "Computer Lab",
    description: "High-speed networked computing lab equipped with modern software and coding platforms.",
    image: "/uploads/240_F_274385444_M9wwLkwPTAYj8qtmEB5MLLcuA88OQLec.jpg",
  },
  {
    icon: BookOpen,
    title: "Rich Library",
    description: "Extensive repository of 10,000+ volumes, scientific journals, and quiet research bays.",
    image: library,
  },
  {
    icon: Dumbbell,
    title: "Sports Complex",
    description: "Multi-acre grounds for cricket, basketball, track & field, and professional physical training.",
    image: "/uploads/DSC_1060.JPG",
  },
  {
    icon: Palette,
    title: "Fine Arts Studio",
    description: "Creative studio for oil painting, clay sculpture, traditional crafts, and music expression.",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400",
  },
  {
    icon: Bus,
    title: "Fleet Transport",
    description: "Safe, GPS-tracked school bus fleet with speed governors covering all major district routes.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400",
  },
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const FacilitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden text-white">
      {/* Background Pattern & Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.1)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-400/15 border border-sky-400/30 text-sky-400 text-xs uppercase tracking-[0.2em] font-bold mb-4 shadow-inner mx-auto">
            <Sparkles size={13} />
            Infrastructure & Amenities
          </div>
          <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-4">
            World-Class <span className="ice-gradient-text font-black">Campus Spaces</span>
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed px-4">
            Purpose-built 15+ acre architectural facilities designed to foster scientific inquiry, athletic grit, artistic passion, and collaborative mastery.
          </p>
        </motion.div>

        {/* Facilities Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex overflow-x-auto snap-x snap-mandatory pb-8 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 hide-scrollbar md:overflow-visible md:pb-0 pt-0"
        >
          {facilities.map((facility) => (
            <motion.div
              key={facility.title}
              variants={itemVariants}
              className="group min-w-[280px] w-[85vw] sm:min-w-[320px] sm:w-[320px] md:w-auto snap-center shrink-0"
            >
              <Link to="/facilities" className="block h-full">
                <div className="rounded-3xl overflow-hidden shadow-xl transition-all duration-300 border border-white/10 bg-white/[0.035] backdrop-blur-xl hover:-translate-y-1.5 hover:shadow-2xl hover:border-sky-400/40 hover:bg-white/[0.06] h-full flex flex-col">
                  {/* Image Container */}
                  <div className="relative h-48 md:h-56 overflow-hidden bg-slate-900">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/40 to-transparent" />

                    {/* Icon Badge */}
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-[#0A0A0C]/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-sky-400 group-hover:text-slate-950 transition-all duration-300 border border-white/15">
                      <facility.icon className="text-sky-400 group-hover:text-slate-950 w-5 h-5 transition-colors" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6 flex-1 flex flex-col">
                    <h3 className="font-heading font-bold text-lg md:text-xl text-white mb-2 group-hover:text-sky-400 transition-colors">
                      {facility.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed flex-1">
                      {facility.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between pt-4 border-t border-white/10 text-xs font-bold text-slate-300">
                      <span className="group-hover:text-sky-400 transition-colors">
                        Explore Space
                      </span>
                      <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10 md:mt-14"
        >
          <Button asChild size="lg" variant="outline" className="rounded-full group shadow-md hover:shadow-lg w-full sm:w-auto py-6 md:py-5 border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm backdrop-blur-md">
            <Link to="/facilities" className="flex items-center gap-2">
              <span>Discover All Campus Facilities</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
};

export default memo(FacilitiesSection);
