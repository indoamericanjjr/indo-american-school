import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, memo } from "react";
import { GraduationCap, Users, Trophy, BookOpen, Clock, Star, Award, Target, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useSiteImages } from "@/hooks/use-site-images";

/* eslint-disable @typescript-eslint/no-explicit-any */
import about1 from "@/assets/optimized/about-1.webp";
import about2 from "@/assets/optimized/about-2.webp";
import about3 from "@/assets/optimized/about-3.webp";

const stats = [
  { icon: GraduationCap, value: "5000+", label: "Happy Students" },
  { icon: Users, value: "200+", label: "Expert Faculty" },
  { icon: Trophy, value: "150+", label: "State & Nat'l Awards" },
  { icon: BookOpen, value: "24+", label: "Years of Heritage" },
];

const features = [
  {
    icon: Clock,
    title: "Distinguished Faculty",
    description: "Decades of pedagogical excellence with individual mentorship and personalized care for every student.",
  },
  {
    icon: Star,
    title: "Modern Infrastructure",
    description: "Digital smart classrooms, high-tech STEM labs, and Olympic-grade athletic facilities for all-round growth.",
  },
  {
    icon: Award,
    title: "Board Exam Dominance",
    description: "Consistent 95%+ district toppers in CBSE board examinations across Science, Commerce & Humanities.",
  },
  {
    icon: Target,
    title: "Holistic Development",
    description: "Equal emphasis on character building, public speaking, performing arts, and competitive sports mastery.",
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
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 14 }
  }
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { getImage } = useSiteImages();

  const aboutImg1 = getImage('about_image_1', about1);
  const aboutImg2 = getImage('about_image_2', about2);
  const aboutImg3 = getImage('about_image_3', about3);

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden">
      {/* Background Radial Dots & Ambient Prismatic Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.1)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
      <div className="absolute -top-32 right-1/4 w-[600px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 left-10 w-[500px] h-[300px] bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Luxury Stats Bar - Floating Bento Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 -mt-16 md:-mt-24 mb-16 md:mb-24 relative z-20"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-white/[0.035] backdrop-blur-2xl rounded-2xl p-5 sm:p-6 md:p-7 text-center border border-white/10 shadow-2xl hover:border-sky-400/40 hover:bg-white/[0.06] hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-center">
                {/* Hyper-Ice Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-500 opacity-90 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />

                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sky-400/15 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-sky-400/30 group-hover:scale-110 group-hover:bg-sky-400 group-hover:text-slate-950 transition-all duration-300">
                  <stat.icon className="text-sky-400 group-hover:text-slate-950 w-6 h-6 transition-colors" />
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-white mb-0.5 tracking-tight group-hover:text-sky-400 transition-colors">
                  {stat.value}
                </h3>
                <p className="text-slate-400 text-[11px] sm:text-xs font-bold uppercase tracking-wider">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content & Bento Features */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-400/15 border border-sky-400/30 text-sky-400 text-xs uppercase tracking-[0.2em] font-bold mb-4 shadow-inner">
              <Sparkles size={13} />
              About Indo American School
            </div>

            <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.12] mb-5">
              Nurturing Minds, Building Leaders{" "}
              <span className="ice-gradient-text font-black">
                Since 2002
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              Indo American School, Jhajjar was established with a singular vision: to impart transformative, world-class education that synthesizes rich Indian cultural values with global academic rigor.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
              From our digital smart classrooms and high-tech STEM laboratories to championship-level athletics and experiential learning, IAS empowers every child to discover their innate brilliance and future leadership.
            </p>

            {/* Features Bento Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid sm:grid-cols-2 gap-3.5 sm:gap-4 mb-8"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="group flex gap-3.5 p-4 rounded-2xl bg-white/[0.035] backdrop-blur-xl border border-white/10 hover:border-sky-400/40 hover:bg-white/[0.06] transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-sky-400 group-hover:text-slate-950 transition-all duration-300">
                    <feature.icon size={20} className="text-sky-400 group-hover:text-slate-950 transition-colors" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-heading font-bold text-sm sm:text-base text-white mb-0.5 group-hover:text-sky-400 transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-snug">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-white hover:to-sky-300 text-slate-950 font-black px-7 py-6 text-sm shadow-lg shadow-sky-400/25 hover:shadow-sky-400/40 transition-all duration-300 group">
                <Link to="/about" className="flex items-center gap-2">
                  <span>Explore Our Heritage</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline" className="rounded-full border border-white/20 text-white hover:bg-white/10 font-bold px-6 py-6 text-sm bg-white/5 backdrop-blur-md transition-all">
                <Link to="/facilities">
                  Virtual Campus Facilities
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right - Premium Image Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative order-1 lg:order-2 lg:col-span-5 px-4 sm:px-0"
          >
            <div className="grid grid-cols-12 gap-3 sm:gap-4 relative">
              {/* Main large image */}
              <div className="col-span-7 row-span-2">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-white/5">
                  <img
                    src={aboutImg1}
                    alt="Classroom learning at Indo American School"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Top right image */}
              <div className="col-span-5">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-white/5 translate-y-3 sm:translate-y-6">
                  <img
                    src={aboutImg2}
                    alt="Students studying at IAS"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Bottom right image */}
              <div className="col-span-5">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-white/5 translate-y-3 sm:translate-y-6 mt-3">
                  <img
                    src={aboutImg3}
                    alt="School campus activities"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Prestige Floating Prismatic Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -6 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7, type: "spring" }}
              className="absolute -bottom-4 sm:-bottom-6 -left-2 sm:-left-4 bg-gradient-to-br from-sky-400 via-sky-300 to-sky-400 text-slate-950 p-4 sm:p-5 rounded-2xl shadow-xl shadow-sky-400/25 z-10 border border-white/30"
            >
              <p className="text-3xl sm:text-4xl font-heading font-black tracking-tight leading-none">24+</p>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-950 mt-1">Years of Trust & Excellence</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default memo(AboutSection);
