import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback, memo } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const BACKEND_BASE_URL = '';

interface GalleryImage {
  id: number;
  title: string;
  category: string | null;
  image_url: string;
}

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch(`${BACKEND_BASE_URL}/api/gallery`);
        if (response.ok) {
          const data = await response.json();
          setGalleryImages(data);
        } else {
          console.error('Failed to fetch gallery images, status:', response.status);
        }
      } catch (error) {
        console.error('Error fetching gallery images:', error);
      }
      setLoading(false);
    };
    fetchImages();
  }, []);

  const openLightbox = useCallback((index: number) => setLightbox(index), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const nextImage = useCallback(() => setLightbox((prev) => prev !== null ? (prev + 1) % galleryImages.length : null), [galleryImages.length]);
  const prevImage = useCallback(() => setLightbox((prev) => prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null), [galleryImages.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (lightbox !== null) {
      if (distance > 50) nextImage();
      else if (distance < -50) prevImage();
    }
  };

  return (
    <>
      <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden text-white">
        {/* Background Pattern & Hyper-Ice Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="container-custom relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-10 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner mx-auto">
              <Sparkles size={13} />
              Life At Indo American School
            </div>
            <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
              Moments of <span className="ice-gradient-text">Excellence & Joy</span>
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed px-4 mt-3">
              Capturing our vibrant assemblies, science exhibitions, national athletic championships, and artistic breakthroughs.
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className={`relative group cursor-pointer overflow-hidden rounded-2xl ${index === 0 ? "col-span-2 row-span-2" : ""}`}>
                  <div className={`${index === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square sm:aspect-[4/3]"} bg-white/5 animate-pulse`} />
                </div>
              ))
            ) : (
              galleryImages.slice(0, 5).map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={`relative group cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-white/10 hover:border-sky-400/40 ${
                    index === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                  onClick={() => openLightbox(index)}
                >
                  <div className={`${index === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square sm:aspect-[4/3]"} overflow-hidden bg-slate-900`}>
                    <img
                      src={`${BACKEND_BASE_URL}${image.image_url}?width=${index === 0 ? '800' : '400'}&quality=80&format=webp`}
                      srcSet={`${BACKEND_BASE_URL}${image.image_url}?width=400&quality=80&format=webp 400w, ${BACKEND_BASE_URL}${image.image_url}?width=800&quality=80&format=webp 800w, ${BACKEND_BASE_URL}${image.image_url}?width=1200&quality=80&format=webp 1200w`}
                      sizes={index === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"}
                      alt={image.title || `School gallery photo showing ${image.category || 'event'}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/90 via-[#0A0A0C]/30 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[10px] sm:text-xs text-sky-400 font-extrabold mb-1 uppercase tracking-wider">{image.category}</span>
                    <h3 className="text-white font-heading font-bold text-sm sm:text-lg leading-snug drop-shadow-md">{image.title}</h3>
                  </div>
                  <div className="absolute top-3.5 right-3.5 w-9 h-9 bg-[#0A0A0C]/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                    <ZoomIn className="text-white w-4 h-4" />
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* View More */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-10 md:mt-14"
          >
            <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-black px-8 py-6 text-sm shadow-lg shadow-sky-500/20 hover:shadow-sky-500/35 transition-all duration-300 group">
              <Link to="/gallery" className="flex items-center gap-2">
                <span>Explore Complete Campus Gallery</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-[#070709]/95 backdrop-blur-md z-[100] flex items-center justify-center p-0 sm:p-4"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute inset-x-0 top-0 p-4 flex justify-end z-10 bg-gradient-to-b from-[#070709]/80 to-transparent">
            <button 
              onClick={closeLightbox}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors border border-white/10"
              aria-label="Close"
            >
              <X size={20} className="sm:w-6 sm:h-6" />
            </button>
          </div>
          
          <button 
            onClick={prevImage}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 hidden sm:flex w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white transition-colors border border-white/10 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextImage}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 hidden sm:flex w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white transition-colors border border-white/10 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>

          <motion.div
            key={lightbox}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-5xl h-full sm:h-auto max-h-screen sm:max-h-[85vh] flex flex-col justify-center relative"
          >
            <div className="relative w-full h-full sm:h-auto flex items-center justify-center">
              <img
                src={`${BACKEND_BASE_URL}${galleryImages[lightbox].image_url}?width=1200&quality=80&format=webp`}
                srcSet={`${BACKEND_BASE_URL}${galleryImages[lightbox].image_url}?width=800&quality=80&format=webp 800w, ${BACKEND_BASE_URL}${galleryImages[lightbox].image_url}?width=1200&quality=80&format=webp 1200w, ${BACKEND_BASE_URL}${galleryImages[lightbox].image_url}?width=1600&quality=80&format=webp 1600w`}
                sizes="100vw"
                alt={galleryImages[lightbox].title}
                loading="lazy"
                className="max-w-full max-h-screen sm:max-h-[75vh] object-contain sm:rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
            
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#070709]/90 via-[#070709]/50 to-transparent p-6 text-center text-white sm:relative sm:bg-none sm:p-4">
              <h3 className="text-lg sm:text-xl font-bold drop-shadow-lg">{galleryImages[lightbox].title}</h3>
              <p className="text-xs sm:text-sm text-sky-400 font-semibold mt-1 uppercase tracking-wider">{galleryImages[lightbox].category}</p>
              <div className="sm:hidden flex justify-center mt-4 gap-8">
                <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="p-2 text-white/70 hover:text-white"><ChevronLeft size={28} /></button>
                <div className="text-xs text-white/50 flex items-center">{lightbox + 1} / {galleryImages.length}</div>
                <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="p-2 text-white/70 hover:text-white"><ChevronRight size={28} /></button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default memo(GallerySection);
