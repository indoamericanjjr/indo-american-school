import Layout from "@/components/layout/Layout";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { GraduationCap, Target, Eye, Heart, Users, Award, BookOpen, Star, MapPin, Phone, Mail, Clock, Shield, Lightbulb, Globe, Home, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Tilt from "react-parallax-tilt";

const schoolCampus = "/uploads/school-campus.jpg";
import directorImg from "@/assets/optimized/about-1.webp";
import principalImg from "@/assets/optimized/about-2.webp";
import chairmanImg from "@/assets/optimized/about-3.webp";
import culturalImg from "@/assets/optimized/cultural.webp";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 200]);

  useEffect(() => {
    if (window.location.hash) {
      const element = document.getElementById(window.location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  const stats = [
    { number: "23+", label: "Years of Excellence", icon: Award },
    { number: "5000+", label: "Students Enrolled", icon: Users },
    { number: "200+", label: "Qualified Teachers", icon: GraduationCap },
    { number: "95%", label: "Board Results", icon: Star },
  ];

  const values = [
    { icon: Shield, title: "Integrity", description: "We uphold the highest standards of honesty and ethical behavior in all our actions." },
    { icon: Star, title: "Excellence", description: "We strive for excellence in academics, sports, and character development." },
    { icon: Heart, title: "Compassion", description: "We foster a caring environment where every student feels valued and supported." },
    { icon: Lightbulb, title: "Innovation", description: "We embrace modern teaching methods and technology-enhanced learning." },
    { icon: Globe, title: "Global Citizenship", description: "We prepare students to be responsible citizens of the world." },
    { icon: Users, title: "Collaboration", description: "We believe in teamwork and building strong community bonds." },
  ];

  const leadership = [
    { name: "Bijender Kadian", role: "Director", image: directorImg, qualification: "M.A., B.Ed." },
    { name: "Mrs. Mamta", role: "Principal", image: principalImg, qualification: "M.A., B.Ed." },
    { name: "Mohit Kadian", role: "Chairman", image: chairmanImg, qualification: "M.Sc., M.Ed." },
  ];



  return (
    <>
      <Helmet>
        <title>Who We Are | About Indo American School Jhajjar | Our Legacy & Vision</title>
        <meta name="description" content="Learn about the 24+ years legacy of Indo American School Jhajjar. Established in 2002, we follow the CBSE curriculum (Affiliation No: 530459) with a mission to nurture young minds through quality education, leadership, and holistic development." />
        <meta name="keywords" content="Indo American School Jhajjar history, Who We Are Indo American School, school director Bijender Kadian, principal message Mrs Mamta, school vision Jhajjar, educational mission Haryana, Jhajjar school legacy" />
        <link rel="canonical" href="https://indoamericanjjr.com/about" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/about" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Who We Are | About Indo American School Jhajjar" />
        <meta property="og:description" content="Discover our journey since 2002, our core values, vision, and leadership team dedicated to educational excellence at Indo American School Jhajjar." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/about" />
        <meta property="twitter:title" content="Who We Are | About Indo American School Jhajjar" />
        <meta property="twitter:description" content="Discover our journey since 2002, core values, and leadership team dedicated to excellence." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AboutPage",
                "name": "Who We Are - About Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/about",
                "mainEntity": {
                  "@type": "School",
                  "name": "Indo American School Jhajjar",
                  "foundingDate": "2002",
                  "founder": "Bijender Kadian",
                  "description": "Indo American School is a premier CBSE affiliated senior secondary school in Jhajjar, Haryana, dedicated to providing quality education.",
                  "logo": "https://indoamericanjjr.com/indo-logo.png",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Agrasen Chowk / Talao Road",
                    "addressLocality": "Jhajjar",
                    "addressRegion": "Haryana",
                    "postalCode": "124103",
                    "addressCountry": "IN"
                  }
                }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://indoamericanjjr.com/" },
                  { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://indoamericanjjr.com/about" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative min-h-[50vh] md:min-h-[58vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C]">
          <div className="absolute inset-0">
            <motion.img
              src={`${schoolCampus}?width=1200&quality=85&format=webp`}
              alt="Classroom learning"
              loading="lazy"
              style={{ y: yParallax, scale: 1.15 }}
              className="w-full h-full object-cover opacity-25 filter brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/90 via-[#0A0A0C]/75 to-[#0A0A0C]" />
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none" />
          </div>

          {/* Breadcrumb */}
          <div className="absolute top-6 left-4 md:left-8 z-10">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/70 text-xs font-medium">
              <Link to="/" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                <Home size={13} />
                <span>Home</span>
              </Link>
              <ChevronRight size={13} className="text-white/40" />
              <span className="text-sky-400 font-semibold">About Us</span>
            </div>
          </div>

          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto py-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-5 shadow-inner"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              Established 2002 • 24+ Years of Educational Eminence
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-white mb-5"
            >
              A Legacy of <span className="ice-gradient-text">Excellence</span> & Character
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed"
            >
              Combining time-tested Indian values with globally aligned pedagogies to prepare tomorrow's visionaries.
            </motion.p>
          </div>
        </section>

        {/* Stats Bento Strip */}
        <section className="relative z-20 -mt-10 mb-8 container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card bg-white/[0.03] backdrop-blur-xl p-5 md:p-6 rounded-2xl border border-white/10 shadow-xl text-center group hover:border-sky-400/40 transition-all hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center mx-auto mb-3 group-hover:bg-sky-400 transition-colors">
                  <stat.icon className="text-sky-400 group-hover:text-slate-950 transition-colors" size={22} />
                </div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white tracking-tight">{stat.number}</p>
                <p className="text-xs md:text-sm text-slate-400 mt-1 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Our Story */}
        <section id="our-story" className="section-padding py-16 md:py-24 bg-[#0A0A0C] text-white" ref={ref}>
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-3">
                  Our Genesis & Ethos
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight mt-1 mb-6 leading-tight">
                  Over Two Decades of Inspiring <span className="ice-gradient-text">Young Leaders</span>
                </h2>
                <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
                  <p>
                    Indo American School was founded in 2002 with a singular vision: to create an educational institution that combines the depth of Indian moral values with state-of-the-art international educational pedagogy.
                  </p>
                  <p>
                    What started with humble beginnings has blossomed into one of Jhajjar's most revered CBSE institutions. Across 24+ illustrious years, our alumni have achieved stellar success across national competitive examinations, civil services, defense leadership, engineering, medicine, and entrepreneurship.
                  </p>
                  <p>
                    Today, IAS stands proud with a pristine campus, smart technology-enabled classrooms, and an uncompromising commitment to scholastic mastery and character fortitude.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400 font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-white">CBSE Affiliation</h4>
                      <p className="text-xs text-slate-400">Code #530459</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400 font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-white">Holistic Curriculum</h4>
                      <p className="text-xs text-slate-400">Pre-Nursery to Grade XII</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 ring-1 ring-black/10 group">
                  <img
                    src="/uploads/DSC_5149.JPG"
                    alt="School History and Campus Life"
                    loading="lazy"
                    className="w-full h-[420px] md:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs uppercase tracking-widest text-sky-400 font-semibold">Campus Life & Sports</p>
                    <p className="text-lg font-heading font-bold mt-1">Holistic environment designed for young champions</p>
                  </div>
                </div>

                {/* Floating Prestige Badge */}
                <div className="absolute -bottom-6 -left-4 md:-left-6 bg-gradient-to-br from-[#121217] to-[#0A0A0C] text-white p-5 md:p-6 rounded-2xl shadow-2xl border border-sky-400/30">
                  <p className="text-3xl md:text-4xl font-extrabold font-heading ice-gradient-text">24+</p>
                  <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold mt-1">Years of Academic Brilliance</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Director's Message */}
        <section id="principals-message" className="py-20 bg-[#070709] relative overflow-hidden border-y border-white/10 text-white">
          <div className="container-custom relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-3">
                  From the Director's Desk
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight mb-6">
                  Empowering Minds, <span className="ice-gradient-text">Enriching Souls</span>
                </h2>
                
                <div className="relative pl-6 border-l-2 border-sky-400 space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
                  <p className="italic font-serif text-slate-100 text-base md:text-lg">
                    "Education is not the learning of facts, but the training of the mind to think."
                  </p>
                  <p>
                    It gives me immense pleasure to welcome you to Indo American School, where we have been nurturing young minds for over two decades. Our school is not just an educational institution; it is a sanctum where students discover their latent capabilities and transform into upright, compassionate citizens.
                  </p>
                  <p>
                    At IAS, we believe that every child arrives with unique promise. Our distinguished faculty, digitally equipped laboratories, and value-based pedagogy ensure that every student thrives in an environment of warmth, discipline, and scholarly curiosity.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-heading font-bold text-white">Mr. Bijender Kadian</h4>
                    <p className="text-xs uppercase tracking-wider text-sky-400 font-semibold mt-0.5">Director & Founder, Indo American School</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400">
                    <Award size={24} />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="relative mx-auto max-w-sm lg:max-w-none">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 ring-1 ring-black/10">
                    <img src={culturalImg} alt="Director & Campus" loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-sky-500/20 rounded-full blur-2xl pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section id="vision-mission" className="py-20 bg-[#0A0A0C] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />
          <div className="container-custom relative z-10">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <span className="text-sky-400 text-xs uppercase tracking-widest font-semibold">Institutional Cornerstones</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2">Our Vision & Mission</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card bg-white/[0.03] border border-white/10 p-8 rounded-3xl hover:border-sky-400/40 transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-sky-400 via-sky-300 to-sky-400 text-slate-950 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-sky-500/20">
                  <Eye size={28} />
                </div>
                <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 text-white">Our Vision</h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  To be a premier center of educational distinction that molds confident, morally upright, and intellectually profound individuals capable of navigating global challenges while upholding rich humanitarian ideals.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="glass-card bg-white/[0.03] border border-white/10 p-8 rounded-3xl hover:border-sky-400/40 transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-sky-400 via-sky-300 to-sky-400 text-slate-950 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-sky-500/20">
                  <Target size={28} />
                </div>
                <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 text-white">Our Mission</h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  To deliver learner-centric education that harmonizes scholastic mastery, physical vigor, creative expression, and ethical character, providing each student the tools to lead with integrity and purpose.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section id="core-values" className="section-padding py-20 bg-[#0A0A0C] text-white">
          <div className="container-custom">
            <div className="text-center mb-14 max-w-xl mx-auto">
              <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Guiding Pillars</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">Our Core Values</h2>
              <p className="text-slate-300 text-sm mt-2">The enduring principles that define the ethos of Indo American School</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, i) => (
                <Tilt key={value.title} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={2000}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-white/[0.03] backdrop-blur-xl h-full p-7 rounded-2xl border border-white/10 shadow-sm hover:shadow-xl hover:border-sky-400/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-sky-500/10 border border-sky-400/25 rounded-xl flex items-center justify-center mb-5 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                      <value.icon className="text-sky-400 group-hover:text-slate-950 transition-colors" size={24} />
                    </div>
                    <h3 className="text-lg font-heading font-bold mb-2 text-white group-hover:text-sky-300 transition-colors">{value.title}</h3>
                    <p className="text-slate-300/80 text-sm leading-relaxed">{value.description}</p>
                  </motion.div>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        {/* School Leadership */}
        <section id="leadership" className="section-padding py-20 bg-[#070709] border-t border-white/10 text-white">
          <div className="container-custom">
            <div className="text-center mb-14 max-w-xl mx-auto">
              <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Academic Stewardship</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">School Leadership</h2>
              <p className="text-slate-300 mt-2 text-sm">
                Distinguished educators and mentors dedicated to cultivating intellectual brilliance.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {leadership.map((leader, i) => (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white/[0.03] backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 shadow-xl hover:shadow-2xl hover:border-sky-400/40 transition-all group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-900 relative">
                    <img src={leader.image} alt={leader.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-heading font-bold text-white">{leader.name}</h3>
                    <p className="text-sky-400 font-semibold text-sm mt-1">{leader.role}</p>
                    <p className="text-slate-400 text-xs mt-1.5 font-medium">{leader.qualification}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </Layout>
    </>
  );
};

export default About;


