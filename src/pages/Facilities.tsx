import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import {
  Building2, FlaskConical, BookOpen, Monitor, Dumbbell, Bus,
  Shield, Wifi, TreePine, Music, Palette,
  Microscope, Laptop, Library, Waves, Trophy, Heart,
  Camera, Video, Headphones, Gamepad2, GraduationCap, Users, Home, ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Helmet } from "react-helmet-async";

const library = "/uploads/library.jpg";

const Facilities = () => {
  const mainFacilities = [
    {
      icon: FlaskConical,
      title: "Science Laboratories",
      description: "State-of-the-art physics, chemistry, and biology labs equipped with modern apparatus and safety equipment for hands-on scientific learning.",
      image: "/uploads/240_F_409195861_3JFdY7kvxO5GFV2zsrvlXEv5p6dYHBpB.jpg",
      features: [
        "Separate labs for Physics, Chemistry & Biology",
        "Modern scientific equipment and apparatus",
        "Safety equipment including fire extinguishers, first aid",
        "Capacity for 40 students per lab session",
        "Dedicated lab assistants",
        "Regular practical sessions as per CBSE curriculum"
      ]
    },
    {
      icon: Monitor,
      title: "Computer Labs",
      description: "Two fully air-conditioned computer labs with latest hardware and software, providing digital literacy from primary classes onwards.",
      image: "/uploads/240_F_274385444_M9wwLkwPTAYj8qtmEB5MLLcuA88OQLec.jpg",
      features: [
        "60+ latest computers with high-speed internet",
        "Licensed educational software",
        "Coding and programming facilities",
        "Separate labs for junior and senior students",
        "Smart boards for demonstrations",
        "Regular maintenance and upgrades"
      ]
    },
    {
      icon: Library,
      title: "Library & Reading Room",
      description: "A treasure trove of knowledge with over 15,000 books, journals, and digital resources in a peaceful, inspiring environment.",
      image: library,
      features: [
        "15,000+ books across all subjects",
        "Reference section with encyclopedias",
        "Digital library with e-books access",
        "Separate reading rooms for different age groups",
        "Magazine and newspaper section",
        "Automated book tracking system"
      ]
    },
    {
      icon: Dumbbell,
      title: "Sports Complex",
      description: "Comprehensive sports facilities including playgrounds, indoor games, and professional coaching for various sports.",
      image: "/uploads/DSC_1060.JPG",
      features: [
        "Cricket ground with practice nets",
        "Basketball and volleyball courts",
        "Football and hockey field",
        "400m athletics track",
        "Indoor badminton courts",
        "Table tennis and chess rooms"
      ]
    },
    {
      icon: Palette,
      title: "Art & Craft Studio",
      description: "Creative spaces equipped with all art supplies for students to explore their artistic potential.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
      features: [
        "Spacious art studio with natural lighting",
        "All types of art supplies provided",
        "Pottery and sculpture section",
        "Art exhibitions and displays",
        "Craft workshop facilities",
        "Expert art teachers"
      ]
    }
  ];

  const classroomFeatures = [
    { icon: Monitor, title: "Smart Boards", description: "Interactive digital boards in every classroom" },
    { icon: Wifi, title: "Wi-Fi Enabled", description: "High-speed internet connectivity throughout" },
    { icon: Headphones, title: "Audio-Visual", description: "Projectors and sound systems for multimedia learning" },
    { icon: TreePine, title: "Well Ventilated", description: "Large windows with natural light and air" },
    { icon: Users, title: "Optimal Size", description: "30-35 students per class for individual attention" },
    { icon: Shield, title: "Safe Environment", description: "CCTV monitored and secure spaces" },
  ];

  const supportFacilities = [
    {
      category: "Transport",
      icon: Bus,
      items: [
        "Fleet of 15+ school buses covering Jhajjar and surrounding areas",
        "GPS-enabled tracking for parent peace of mind",
        "Trained drivers and female attendants on each bus",
        "Regular maintenance and safety checks",
        "AC and non-AC options available",
        "Door-to-door pickup and drop facility"
      ]
    },
    {
      category: "Medical Room",
      icon: Heart,
      items: [
        "Full-time trained nurse on campus",
        "First-aid facilities and emergency medicines",
        "Regular health check-ups for all students",
        "Tie-up with nearby hospital for emergencies",
        "Vaccination and health awareness programs",
        "Student health records maintained"
      ]
    },
    {
      category: "Security",
      icon: Shield,
      items: [
        "24/7 security personnel at all entry points",
        "CCTV surveillance across campus",
        "Visitor management system with ID verification",
        "Fire safety equipment and drills",
        "Boundary walls and secured gates",
        "Emergency evacuation protocols"
      ]
    }
  ];

  const specialRooms = [
    { icon: Microscope, name: "Biology Lab", desc: "Specimen collection and microscopy" },
    { icon: FlaskConical, name: "Chemistry Lab", desc: "Chemical experiments and analysis" },
    { icon: Laptop, name: "Robotics Lab", desc: "STEM and robotics projects" },
    { icon: Video, name: "AV Room", desc: "Seminars and presentations" },
    { icon: Gamepad2, name: "Activity Room", desc: "Indoor games and recreation" },
    { icon: GraduationCap, name: "Seminar Hall", desc: "300 seat auditorium" },
    { icon: Camera, name: "Photography", desc: "Photography club studio" },
    { icon: Trophy, name: "Trophy Room", desc: "Achievements display" },
  ];

  const infrastructureStats = [
    { value: "5", label: "Acres Campus", icon: Building2 },
    { value: "60+", label: "Classrooms", icon: GraduationCap },
    { value: "6", label: "Laboratories", icon: FlaskConical },
    { value: "15+", label: "School Buses", icon: Bus },
    { value: "15,000+", label: "Library Books", icon: BookOpen },
    { value: "100%", label: "CCTV Coverage", icon: Camera },
  ];

  return (
    <>
      <Helmet>
        <title>Campus Facilities & Labs | Indo American School Jhajjar</title>
        <meta name="description" content="Explore world-class campus facilities at Indo American School Jhajjar: 5-acre campus, smart classrooms, Physics/Chemistry/Biology/Computer labs, robotics lab, sports grounds, library & transport." />
        <meta name="keywords" content="Indo American School facilities, school labs Jhajjar, smart classrooms Jhajjar, science lab Jhajjar, robotics lab Jhajjar, school transport Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/facilities" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/facilities" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Campus Facilities & Labs | Indo American School Jhajjar" />
        <meta property="og:description" content="Tour our 5-acre campus, smart classrooms, science labs, library, and sports complex at Indo American School Jhajjar." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/facilities" />
        <meta property="twitter:title" content="Campus Facilities & Labs | Indo American School Jhajjar" />
        <meta property="twitter:description" content="World-class campus facilities at Indo American School Jhajjar." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Facilities & Campus Infrastructure - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/facilities",
                "description": "Details of science labs, smart classrooms, robotics lab, sports grounds, and transport facilities at Indo American School Jhajjar.",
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
                  { "@type": "ListItem", "position": 2, "name": "Facilities", "item": "https://indoamericanjjr.com/facilities" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="relative min-h-[50vh] md:min-h-[56vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-20">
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
              <span className="text-sky-400 font-semibold">Facilities</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-4xl mx-auto py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-5 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                5-Acre Lush Green Campus • State-of-the-Art Infrastructure
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-5 text-white">
                World-Class <span className="ice-gradient-text">Campus</span> & Facilities
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
                Purpose-built spaces designed to ignite curiosity, foster innovation, and cultivate all-round physical and intellectual mastery.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Bento Strip */}
        <section className="relative z-20 -mt-10 mb-8 container-custom">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {infrastructureStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#121217]/90 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-lg text-center group hover:border-sky-400/40 transition-all hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-400/15 flex items-center justify-center mx-auto mb-2 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                  <stat.icon className="w-5 h-5 text-sky-400 group-hover:text-slate-950 transition-colors" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold font-heading text-white tracking-tight">{stat.value}</p>
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mt-0.5">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Main Facilities */}
        <section className="section-padding py-20 bg-[#070709] text-white border-y border-white/10">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 max-w-2xl mx-auto"
            >
              <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Academic Infrastructure</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
                Cutting-Edge Learning Spaces
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                From high-precision laboratories to expansive sports grounds, explore our learning ecosystem.
              </p>
            </motion.div>

            <div className="space-y-16">
              {mainFacilities.map((facility, i) => (
                <motion.div
                  key={facility.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white/[0.035] backdrop-blur-xl rounded-3xl border border-white/10 hover:border-sky-400/40 p-6 sm:p-8 lg:p-10 shadow-xl transition-all"
                >
                  <div className={`grid lg:grid-cols-12 gap-8 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                    <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:col-start-7' : ''}`}>
                      <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-white/10 group">
                        <img
                          src={`${facility.image}?width=900&quality=85&format=webp`}
                          alt={facility.title}
                          loading="lazy"
                          className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r from-sky-400 to-sky-300 text-slate-950 shadow-md">
                            {facility.title}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-sky-400/15 flex items-center justify-center shrink-0">
                          <facility.icon className="w-6 h-6 text-sky-400" />
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                          {facility.title}
                        </h3>
                      </div>
                      
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                        {facility.description}
                      </p>

                      <div className="space-y-2.5 pt-4 border-t border-white/10">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-white mb-2">Key Features:</h4>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {facility.features.map((feature, j) => (
                            <div key={j} className="flex items-start gap-2.5">
                              <div className="w-5 h-5 rounded-full bg-sky-400/20 flex items-center justify-center shrink-0 mt-0.5 text-sky-400 text-xs font-bold">
                                ✓
                              </div>
                              <span className="text-xs sm:text-sm text-slate-300 font-medium leading-tight">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Smart Classrooms */}
        <section className="section-padding py-20 bg-[#0A0A0C] text-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14 max-w-2xl mx-auto"
            >
              <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Digital Learning</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
                Interactive Smart Classrooms
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Merging multimedia pedagogy with interactive displays for 21st-century immersive learning.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {classroomFeatures.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="h-full bg-[#121217] backdrop-blur-xl border border-white/10 hover:border-sky-400/40 hover:shadow-xl transition-all rounded-2xl group text-white">
                    <CardContent className="p-7">
                      <div className="w-12 h-12 rounded-xl bg-sky-400/15 flex items-center justify-center mb-4 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                        <feature.icon className="w-6 h-6 text-sky-400 group-hover:text-slate-950 transition-colors" />
                      </div>
                      <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Rooms */}
        <section className="section-padding py-20 bg-[#070709] text-white relative overflow-hidden border-t border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.1)_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14 max-w-2xl mx-auto"
            >
              <span className="text-sky-400 text-xs uppercase tracking-widest font-semibold">Specialized Facilities</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-white">Specialized Learning Arenas</h2>
              <p className="text-slate-400 text-sm mt-2">Dedicated rooms for hands-on exploration and extracurricular excellence.</p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {specialRooms.map((room, i) => (
                <motion.div
                  key={room.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white/[0.035] backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center hover:border-sky-400/40 hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-400/15 flex items-center justify-center mx-auto mb-3 text-sky-400">
                    <room.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-white mb-1">{room.name}</h3>
                  <p className="text-xs text-slate-300 leading-snug">{room.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Support Facilities */}
        <section className="section-padding py-20 bg-[#0A0A0C] text-white border-t border-white/10">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14 max-w-2xl mx-auto"
            >
              <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Campus Logistics</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
                Support & Student Care
              </h2>
              <p className="text-slate-400 text-sm mt-2">Comprehensive health, safety, and transit networks serving the student body.</p>
            </motion.div>

            <Tabs defaultValue="Transport" className="w-full">
              <TabsList className="flex flex-wrap justify-center gap-2 mb-10 bg-transparent h-auto p-0">
                {supportFacilities.map((facility) => (
                  <TabsTrigger
                    key={facility.category}
                    value={facility.category}
                    className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-400 data-[state=active]:to-sky-300 data-[state=active]:text-slate-950 border border-white/10 text-slate-300 hover:text-white flex items-center gap-2"
                  >
                    <facility.icon className="w-4 h-4" />
                    {facility.category}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {supportFacilities.map((facility) => (
                <TabsContent key={facility.category} value={facility.category}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="max-w-3xl mx-auto bg-[#121217] backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl p-6 sm:p-8 text-white">
                      <CardHeader className="text-center pb-6">
                        <div className="w-16 h-16 rounded-2xl bg-sky-400/15 flex items-center justify-center mx-auto mb-3">
                          <facility.icon className="w-8 h-8 text-sky-400" />
                        </div>
                        <CardTitle className="text-2xl font-heading font-bold text-white">
                          {facility.category} Infrastructure
                        </CardTitle>
                        <CardDescription className="text-xs uppercase tracking-wider font-semibold text-sky-400">
                          Comprehensive {facility.category.toLowerCase()} services across Jhajjar district
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="grid sm:grid-cols-2 gap-3.5">
                          {facility.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-5 h-5 rounded-full bg-sky-400/20 flex items-center justify-center shrink-0 mt-0.5 text-sky-400 text-xs font-bold">
                                ✓
                              </div>
                              <span className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Virtual Tour CTA */}
        <section className="py-20 bg-gradient-to-br from-[#070709] via-[#0A0A0C] to-[#121217] text-white relative overflow-hidden border-t border-white/10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="container-custom text-center relative z-10 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-4">
                Schedule An Experience
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white mb-4">
                Experience Our Campus <span className="ice-gradient-text">Firsthand</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto">
                Schedule a guided campus walkthrough with our admissions advisors and see our laboratories, libraries, and athletic grounds in person.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 px-8 py-3.5 rounded-full font-black text-xs uppercase tracking-wider shadow-lg shadow-sky-400/25 hover:opacity-95 hover:scale-105 transition-all"
                >
                  Schedule Campus Walkthrough
                </a>
                <a
                  href="/gallery"
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  View Photo Gallery
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Facilities;


