import Layout from "@/components/layout/Layout";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Home, ChevronRight as ChevronRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Tilt from "react-parallax-tilt";

interface GalleryImage {
  id: string;
  title: string;
  category: string | null;
  year: string | null;
  image_url: string;
}

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [showCategorySelection, setShowCategorySelection] = useState(true);
  const [showYearSelection, setShowYearSelection] = useState(false);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch('/api/gallery');
        if (response.ok) {
          const data = await response.json();
          setImages(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error('Error fetching gallery images:', error);
      }
      setLoading(false);
    };
    fetchImages();
  }, []);

  // Get unique categories and years
  const categories = [...new Set(images.map(img => img.category).filter(Boolean))];
  const years = [...new Set(images.map(img => img.year).filter(Boolean))].sort((a, b) => (b || '').localeCompare(a || ''));

  // Filter images based on selection
  const filteredImages = images.filter(img => {
    if (selectedCategory && img.category !== selectedCategory) return false;
    if (selectedYear && img.year !== selectedYear) return false;
    return true;
  });

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setShowCategorySelection(false);
    setShowYearSelection(true);
  };

  const handleYearSelect = (year: string) => {
    setSelectedYear(year);
    setShowYearSelection(false);
  };

  const resetSelection = () => {
    setSelectedCategory(null);
    setSelectedYear(null);
    setShowCategorySelection(true);
    setShowYearSelection(false);
  };

  return (
    <>
      <Helmet>
        <title>Campus Photo Gallery & Campus Life | Indo American School Jhajjar</title>
        <meta name="description" content="Explore our photo gallery showcasing campus life, sports day, annual functions, science exhibitions, and achievements at Indo American School Jhajjar." />
        <meta name="keywords" content="Indo American School gallery, school photos Jhajjar, school events pictures, annual day Jhajjar, sports day Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/gallery" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/gallery" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Campus Photo Gallery | Indo American School Jhajjar" />
        <meta property="og:description" content="Explore photos from academic, cultural, and sports events at Indo American School Jhajjar." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/gallery" />
        <meta property="twitter:title" content="Campus Photo Gallery | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Explore photos from Indo American School Jhajjar." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ImageGallery",
                "name": "Indo American School Jhajjar Photo Gallery",
                "url": "https://indoamericanjjr.com/gallery",
                "description": "Visual highlights and photos from Indo American School Jhajjar.",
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
                  { "@type": "ListItem", "position": 2, "name": "Gallery", "item": "https://indoamericanjjr.com/gallery" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative min-h-[44vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-16">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Breadcrumb */}
          <div className="absolute top-6 left-4 md:left-8 z-10">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/70 text-xs font-medium">
              <Link to="/" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                <Home size={13} />
                <span>Home</span>
              </Link>
              <ChevronRightIcon size={13} className="text-white/40" />
              <span className="text-sky-400 font-semibold">Gallery</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto py-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              Visual Archives • Life at Indo American School
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
              Campus Photo <span className="ice-gradient-text">Gallery</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
              Moments of sporting triumph, creative brilliance, annual functions, and everyday joy at IAS.
            </p>
          </div>
        </section>

        <section className="section-padding py-16 bg-[#070709] border-t border-white/10">
          <div className="container-custom">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin w-10 h-10 border-4 border-sky-400 border-t-transparent rounded-full"></div>
              </div>
            ) : showCategorySelection ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-3">
                  Step 1 of 2
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-2">
                  Select an Event Category
                </h2>
                <p className="text-slate-400 text-sm max-w-md mx-auto mb-10">
                  Filter photographs by specific campus events and activities.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
                  {categories.map((category, i) => (
                    <motion.button
                      key={category}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                      onClick={() => handleCategorySelect(category!)}
                      className="bg-[#121217] backdrop-blur-xl hover:bg-gradient-to-r hover:from-sky-400 hover:to-sky-300 hover:text-slate-950 p-6 rounded-2xl shadow-sm hover:shadow-xl border border-white/10 hover:border-sky-400/40 transition-all duration-300 text-center group cursor-pointer"
                    >
                      <h3 className="font-heading font-bold text-base capitalize text-white group-hover:text-slate-950">
                        {category}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400 group-hover:text-slate-900 font-semibold mt-1">
                        View albums →
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : showYearSelection ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-3">
                  Step 2 of 2
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-2">
                  Select Academic Year
                </h2>
                <p className="text-slate-400 text-sm mb-8">
                  Filtering for <span className="font-bold text-sky-400 capitalize">{selectedCategory}</span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
                  {years.map((year, i) => (
                    <motion.button
                      key={year}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleYearSelect(year!)}
                      className="bg-[#121217] backdrop-blur-xl hover:bg-gradient-to-r hover:from-sky-400 hover:to-sky-300 hover:text-slate-950 p-5 rounded-2xl shadow-sm hover:shadow-xl border border-white/10 hover:border-sky-400/40 transition-all duration-300 group cursor-pointer"
                    >
                      <h3 className="font-heading font-bold text-lg text-white group-hover:text-slate-950">{year}</h3>
                    </motion.button>
                  ))}
                </div>
                <button 
                  onClick={resetSelection} 
                  className="mt-8 text-xs uppercase tracking-wider font-bold text-sky-400 hover:underline cursor-pointer"
                >
                  ← Back to Categories
                </button>
              </motion.div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
                  <div>
                    <h2 className="text-2xl font-heading font-bold text-white">
                      {selectedCategory} Albums
                    </h2>
                    <p className="text-xs uppercase tracking-wider text-slate-400 mt-0.5">
                      Academic Year: <span className="text-sky-400 font-bold">{selectedYear}</span>
                    </p>
                  </div>
                  <button 
                    onClick={resetSelection} 
                    className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-slate-200 hover:border-sky-400 hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    Change Filter ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {filteredImages.length === 0 ? (
                    <div className="col-span-full text-center py-16 bg-[#121217] backdrop-blur-xl rounded-2xl border border-white/10">
                      <p className="text-slate-300 text-sm">No photographs found for this category and year combination.</p>
                      <button onClick={resetSelection} className="mt-3 text-sky-400 font-bold text-xs uppercase tracking-wider">
                        Reset Selection
                      </button>
                    </div>
                  ) : (
                    filteredImages.map((img, i) => (
                      <Tilt key={img.id} tiltMaxAngleX={6} tiltMaxAngleY={6} scale={1.03} transitionSpeed={1500}>
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          transition={{ delay: i * 0.05 }}
                          className="aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-2xl border border-white/10 hover:border-sky-400/40 relative" 
                          onClick={() => setLightbox(images.indexOf(img))}
                        >
                          <img 
                            src={`${img.image_url}?width=800&quality=85&format=webp`} 
                            alt={img.title} 
                            loading="lazy" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <p className="text-white text-xs font-semibold truncate">{img.title}</p>
                          </div>
                        </motion.div>
                      </Tilt>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {lightbox !== null && (
          <div className="fixed inset-0 bg-[#0A0A0C]/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <button 
              onClick={() => setLightbox(null)} 
              className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
            <button 
              onClick={() => setLightbox((lightbox - 1 + images.length) % images.length)} 
              className="absolute left-5 w-11 h-11 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setLightbox((lightbox + 1) % images.length)} 
              className="absolute right-5 w-11 h-11 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>
            <img 
              src={`${images[lightbox].image_url}?width=1400&quality=90&format=webp`} 
              alt={images[lightbox].title} 
              loading="lazy" 
              className="max-w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/20" 
            />
          </div>
        )}
      </Layout>
    </>
  );
};

export default Gallery;


