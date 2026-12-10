import { useState, useEffect, useCallback, memo, useMemo } from "react";
import useIsMobile from "@/hooks/use-is-mobile";
import { useSiteImages } from "@/hooks/use-site-images";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause, Sparkles, ArrowRight, Phone, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import hero1 from "@/assets/optimized/hero-1.webp";
import heroNew from "@/assets/optimized/hero-new.webp";
import worldEducation from "@/assets/optimized/world-education.webp";
import sports from "@/assets/optimized/sports.webp";
import library from "@/assets/optimized/library.webp";

const slideData = [
  {
    id: 1,
    fallbackImage: heroNew,
    slotKey: 'hero_slide_1',
    title: "Inspiring Minds, Empowering Future Leaders",
    subtitle: "Excellence in Education",
    description: "Empowering young minds with knowledge, values, and skills for a brighter tomorrow. Join our family of achievers and leaders.",
    accent: "24+ Years of Trust",
    altDescription: "Students gathering in front of the modern Indo American School building",
  },
  {
    id: 2,
    fallbackImage: worldEducation,
    slotKey: 'hero_slide_2',
    title: "World-Class Education",
    subtitle: "Learn from the Best",
    description: "Our dedicated faculty brings years of experience and passion to every classroom, ensuring personalized attention for each student.",
    accent: "35+ Expert Teachers",
    altDescription: "Dedicated teachers instructing students in a well-lit classroom environment",
  },
  {
    id: 3,
    fallbackImage: sports,
    slotKey: 'hero_slide_3',
    title: "Sports & Athletics",
    subtitle: "Building Champions",
    description: "State-of-the-art sports facilities and professional coaching to nurture athletic talents and promote healthy competition.",
    accent: "10+ Sports Awards",
    altDescription: "Students participating in track and field athletics in the school sports ground",
  },
  {
    id: 4,
    fallbackImage: library,
    slotKey: 'hero_slide_4',
    title: "Modern Infrastructure",
    subtitle: "Innovation & Discovery",
    description: "Well-equipped laboratories for Physics, Chemistry, Biology, and Computer Science to foster scientific temperament.",
    accent: "Smart Classrooms",
    altDescription: "Fully equipped modern science laboratories for student experiments",
  },
  {
    id: 5,
    fallbackImage: hero1,
    slotKey: 'hero_slide_5',
    title: "Cultural Excellence",
    subtitle: "Celebrating Diversity",
    description: "Rich cultural programs and activities that celebrate our heritage while embracing global perspectives.",
    accent: "40+ Events/Year",
    altDescription: "Students performing cultural dances in colorful traditional attire",
  },
  {
    id: 6,
    fallbackImage: library,
    slotKey: 'hero_slide_6',
    title: "Library & Resources",
    subtitle: "Knowledge Hub",
    description: "Extensive library with thousands of books, digital resources, and quiet study spaces for academic excellence.",
    accent: "3,000+ Books",
    altDescription: "Extensive school library filled with books and students studying quietly",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [apiSlides, setApiSlides] = useState<{ id: number; title: string; subtitle: string; description: string; accent: string; image_url: string }[] | null>(null);
  const isMobile = useIsMobile();
  const { getImage } = useSiteImages();

  // Fetch hero slides from API
  useEffect(() => {
    fetch('/api/hero-slides')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setApiSlides(data);
        }
      })
      .catch(() => { });
  }, []);

  // Use API slides if available, otherwise fall back to static slideData
  const slides = useMemo(() => {
    if (apiSlides && apiSlides.length > 0) {
      return apiSlides.map(slide => ({
        id: slide.id,
        image: slide.image_url,
        title: slide.title,
        subtitle: slide.subtitle || '',
        description: slide.description || '',
        accent: slide.accent || '',
        altDescription: slide.title,
      }));
    }
    return slideData.map(slide => ({
      ...slide,
      image: getImage(slide.slotKey, slide.fallbackImage),
    }));
  }, [apiSlides, getImage]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 50) {
      prevSlide();
    } else if (diff < -50) {
      nextSlide();
    }
    setTouchStartX(null);
  };

  // Parallax setup
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 250]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const getMobileBackgroundPosition = () => {
    switch (currentSlide) {
      case 0: return 'center 20%'; // heroNew
      case 1: return '75% 25%'; // worldEducation
      case 2: return 'center 30%'; // sports
      case 3: return 'center 40%'; // library
      case 4: return 'center 20%'; // hero1
      case 5: return 'center 40%'; // library
      default: return 'center 20%';
    }
  };

  return (
    <section
      className={`relative overflow-hidden bg-[#0A0A0C] ${isMobile ? 'h-[65svh] min-h-[360px] max-h-[520px]' : 'h-[100svh] min-h-[600px] max-h-[900px]'}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Slides */}
      <div className="absolute inset-0 bg-[#0A0A0C] overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 overflow-hidden"
            style={{ willChange: 'opacity' }}
          >
            <motion.div
              role="img"
              aria-label={slides[currentSlide].altDescription}
              className="absolute -inset-2 bg-cover md:bg-center transform-gpu will-change-transform"
              style={{
                backgroundImage: `url(${slides[currentSlide].image})`,
                backgroundPosition: isMobile ? getMobileBackgroundPosition() : 'center',
                y: yParallax,
                scale: 1.08 // Ensure edges never show during parallax or subpixel rendering
              }}
            />
            {isMobile ? (
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/90 via-[#0A0A0C]/50 to-[#0A0A0C]/30 pointer-events-none" />
            ) : (
              <>
                {/* Wider banner carbon noir wash with smooth merge toward the right */}
                <div className="absolute inset-y-0 left-0 w-full lg:w-4/5 bg-gradient-to-r from-[#0A0A0C]/95 via-[#0A0A0C]/80 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-44 md:h-56 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/70 to-transparent pointer-events-none" />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ambient Prismatic Radial Highlights */}
      {!isMobile && (
        <>
          <div
            className="absolute top-16 right-24 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none transform-gpu animate-pulse"
          />
          <div
            className="absolute bottom-28 left-16 w-60 h-60 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none transform-gpu animate-pulse"
          />
        </>
      )}

      {/* Main Content */}
      <div className={`relative h-full container-custom flex ${isMobile ? 'items-end justify-center pb-20' : 'items-center'} z-10`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            className={`max-w-3xl w-full ${isMobile ? 'text-center flex flex-col items-center px-4 max-w-md mx-auto' : 'text-left'}`}
          >
            {/* Accent Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-flex items-center gap-2.5 rounded-full font-bold uppercase tracking-[0.14em] select-none ${isMobile
                ? 'px-3.5 py-1 text-[11px] mb-3 bg-sky-400/15 text-sky-300 border border-sky-400/30 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]'
                : 'px-5 py-2 text-xs mb-5 bg-sky-400/12 text-sky-300 border border-sky-400/35 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]'
                }`}
            >
              <Sparkles size={isMobile ? 12 : 14} className="text-sky-400 shrink-0 animate-pulse" />
              <span className="leading-none pt-0.5">{slides[currentSlide].accent}</span>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, x: isMobile ? 0 : -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.22, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`font-extrabold uppercase tracking-[0.2em] text-sky-400 ${isMobile ? 'text-[11px] mb-2' : 'text-xs sm:text-sm md:text-base mb-3.5'}`}
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`font-heading font-extrabold text-white leading-[1.06] tracking-[-0.035em] ${isMobile ? 'text-3xl sm:text-4xl mb-3' : 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6'
                }`}
            >
              {slides[currentSlide].title}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`text-slate-200/90 leading-[1.7] font-normal ${isMobile ? 'text-xs mb-5 max-w-sm' : 'text-base md:text-lg mb-8 max-w-2xl text-slate-200/95'
                }`}
            >
              {slides[currentSlide].description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-row gap-3.5 w-full ${isMobile ? 'justify-center' : 'items-center sm:items-start'}`}
            >
              <Button
                asChild
                size={isMobile ? "default" : "lg"}
                className={`rounded-full shadow-[0_4px_25px_rgba(56,189,248,0.3)] hover:shadow-[0_8px_35px_rgba(56,189,248,0.5)] group ${isMobile ? 'w-full max-w-[200px] h-11 text-xs' : 'text-sm md:text-base px-8 h-12 md:h-13'
                  }`}
              >
                <Link to="/admissions" className="flex items-center justify-center gap-2">
                  <span>Admissions 2026-27</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300 ease-spring" />
                </Link>
              </Button>

              <Button
                asChild
                size={isMobile ? "default" : "lg"}
                variant="outline"
                className={`rounded-full border border-white/20 hover:border-white/45 text-white hover:text-white bg-white/[0.05] hover:bg-white/[0.12] backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] ${isMobile ? 'w-full max-w-[140px] h-11 text-xs' : 'text-sm md:text-base px-7 h-12 md:h-13'
                  }`}
              >
                <Link to="/about" className="flex items-center justify-center">
                  Discover IAS
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Quick Stats - Desktop Only */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2"
          >
            <div className="flex flex-col gap-4">
              {[
                { id: 'phone', icon: Phone, href: "tel:+919813288030", delay: 1.2 },
                { id: 'instagram', icon: Instagram, href: "https://www.instagram.com/indo_american_school_jhajjar/", delay: 1.3 },
                { id: 'mail', icon: Mail, href: "mailto:info@indoamerican.edu.in", delay: 1.4 },
              ].map((stat) => (
                <motion.a
                  key={stat.id}
                  href={stat.href}
                  {...(stat.icon === Instagram ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: stat.delay }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full w-16 h-16 flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <stat.icon size={24} className="text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}

        {/* Navigation Arrows (Desktop) */}
        {!isMobile && (
          <>
            <button
              onClick={prevSlide}
              className="hidden md:flex absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/30 rounded-full items-center justify-center text-white backdrop-blur-md transition-all duration-300 border border-white/20 group"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              className="hidden md:flex absolute -right-4 md:-right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/30 rounded-full items-center justify-center text-white backdrop-blur-md transition-all duration-300 border border-white/20 group"
              aria-label="Next slide"
            >
              <ChevronRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </>
        )}

        {/* Bottom Controls */}
        <div className={`absolute left-1/2 -translate-x-1/2 flex items-center ${isMobile ? 'bottom-6 gap-4 bg-[#0A0A0C]/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/15' : 'bottom-8 gap-6'}`}>
          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`${isMobile ? 'w-6 h-6 shrink-0 text-white flex items-center justify-center border-r border-white/20 pr-3' : 'w-11 h-11 bg-white/10 hover:bg-white/30 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-all duration-300 border border-white/20'}`}
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isPlaying ? <Pause size={isMobile ? 12 : 16} /> : <Play size={isMobile ? 12 : 16} className={isMobile ? "ml-0.5" : ""} />}
          </button>

          {/* Slide Indicators */}
          <div className="flex gap-1.5 md:gap-2 items-center">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                className="group relative flex items-center justify-center py-2 shrink-0"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div className={`rounded-full transition-all duration-500 ${currentSlide === index
                  ? (isMobile ? "w-6 h-1.5 bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" : "w-10 h-1.5 bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.9)]")
                  : (isMobile ? "w-1.5 h-1.5 bg-white/40" : "w-3 h-1.5 bg-white/40 group-hover:bg-white/60")
                  }`} />
              </button>
            ))}
          </div>

          {/* Slide Counter (Desktop Only) */}
          {!isMobile && (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-white/80 text-xs font-medium">
              <span className="text-sky-400 font-bold">{String(currentSlide + 1)}</span>
              <span className="mx-1">/</span>
              <span>{slides.length}</span>
            </div>
          )}
        </div>

        {/* Scroll Indicator (Desktop Only) */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
          >
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-400">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5"
            >
              <div className="w-1 h-2 bg-sky-400 rounded-full shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Subtle bottom fade into carbon noir */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/60 to-transparent pointer-events-none" />
    </section>
  );
};

export default memo(HeroSlider);


