import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect } from "react";
import {
  BookOpen, GraduationCap, Award, Users, Clock, Calendar,
  Beaker, Calculator, Globe, Palette, Music, Code,
  Trophy, Medal, Star, Target, CheckCircle, ArrowRight,
  Sun, Utensils, Bell, Bus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const Academics = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 200]);

  const curriculumLevels = [
    {
      level: "Pre-Primary",
      grades: "Nursery - KG",
      age: "3-5 years",
      description: "Foundation years focusing on play-based learning, motor skills development, and early literacy.",
      subjects: ["English Rhymes", "Number Games", "Art & Craft", "Physical Play", "Story Time", "Music & Dance"],
      highlights: ["Montessori Methods", "Smart Classrooms", "Individual Attention", "Activity-Based Learning"]
    },
    {
      level: "Primary",
      grades: "I - V",
      age: "6-10 years",
      description: "Building strong fundamentals in core subjects with emphasis on conceptual understanding.",
      subjects: ["English", "Hindi", "Mathematics", "EVS", "Computer Science", "General Knowledge", "Art", "Physical Education"],
      highlights: ["CBSE Curriculum", "Project-Based Learning", "Regular Assessments", "Personality Development"]
    },
    {
      level: "Middle School",
      grades: "VI - VIII",
      age: "11-13 years",
      description: "Expanding knowledge horizons with specialized subject teaching and skill development.",
      subjects: ["English", "Hindi", "Sanskrit", "Mathematics", "Science", "Social Science", "Computer", "Art/Music"],
      highlights: ["Subject Specialists", "Lab Practicals", "Sports Training", "Value Education"]
    },
    {
      level: "Secondary",
      grades: "IX - X",
      age: "14-15 years",
      description: "Board examination preparation with comprehensive coverage and exam strategies.",
      subjects: ["English", "Hindi", "Mathematics", "Science", "Social Science", "IT/Computer"],
      highlights: ["Board Exam Focus", "Career Counseling", "Competitive Exam Prep", "Remedial Classes"]
    },
    {
      level: "Senior Secondary",
      grades: "XI - XII",
      age: "16-17 years",
      description: "Specialized streams with focus on higher education and career preparation.",
      subjects: ["Science Stream: Physics, Chemistry, Biology/Maths", "Commerce Stream: Accounts, Business Studies, Economics", "Humanities: History, Political Science, Geography"],
      highlights: ["Stream Selection", "JEE/NEET Coaching", "Practical Labs", "University Guidance"]
    }
  ];

  const specialPrograms = [
    {
      icon: Beaker,
      title: "Science Excellence Program",
      description: "Advanced science curriculum with hands-on experiments, research projects, and participation in science olympiads and exhibitions.",
      features: ["Weekly Lab Sessions", "Science Club", "Olympiad Training", "Science Fair Participation"]
    },
    {
      icon: Calculator,
      title: "Mathematics Enrichment",
      description: "Strengthening mathematical thinking through problem-solving workshops, mental math training, and competitive mathematics.",
      features: ["Vedic Mathematics", "Math Olympiad Prep", "Problem Solving Club", "Mental Math Training"]
    },
    {
      icon: Globe,
      title: "Language & Communication",
      description: "Comprehensive language program including English proficiency, Hindi literature, and introduction to foreign languages.",
      features: ["English Speaking Club", "Debate & Elocution", "Creative Writing", "Foreign Language Basics"]
    },
    {
      icon: Code,
      title: "Digital Literacy & Coding",
      description: "Future-ready computer education with coding, robotics, and digital skills development from early grades.",
      features: ["Scratch Programming", "Python Basics", "Web Development", "Robotics Club"]
    },
    {
      icon: Palette,
      title: "Arts & Creative Expression",
      description: "Nurturing creativity through visual arts, performing arts, and craft activities integrated with academics.",
      features: ["Drawing & Painting", "Clay Modeling", "Craft Work", "Art Exhibitions"]
    }
  ];

  const achievements = [
    { year: "2024", title: "CBSE Board Toppers", description: "15 students scored above 95% in Class XII", icon: Trophy },
    { year: "2024", title: "Science Olympiad", description: "Gold medals in State Level Science Olympiad", icon: Medal },
    { year: "2023", title: "Sports Excellence", description: "District Champions in Cricket & Basketball", icon: Award },
    { year: "2023", title: "Cultural Awards", description: "Best School Trophy at Inter-School Cultural Fest", icon: Star },
    { year: "2023", title: "100% Pass Rate", description: "All students cleared Class X Board Exams", icon: CheckCircle },
    { year: "2022", title: "Best CBSE School", description: "Awarded Best CBSE School in Jhajjar District", icon: Trophy },
  ];

  const facultyDepartments = [
    { name: "Science Department", teachers: 12, head: "Dr. Ramesh Kumar", subjects: "Physics, Chemistry, Biology" },
    { name: "Mathematics Department", teachers: 8, head: "Mrs. Sunita Sharma", subjects: "Mathematics, Statistics" },
    { name: "Languages Department", teachers: 10, head: "Mr. Anil Verma", subjects: "English, Hindi, Sanskrit" },
    { name: "Social Sciences", teachers: 6, head: "Dr. Meena Gupta", subjects: "History, Geography, Civics, Economics" },
    { name: "Computer Science", teachers: 4, head: "Mr. Vikash Singh", subjects: "Computer Science, IT" },
    { name: "Arts & Music", teachers: 5, head: "Mrs. Kavita Rani", subjects: "Art, Music, Dance" },
    { name: "Physical Education", teachers: 4, head: "Mr. Suresh Yadav", subjects: "Sports, Yoga, Fitness" },
  ];

  const dailySchedule = [
    { time: "7:30 AM - 7:45 AM", activity: "Morning Assembly & Prayer", description: "Morning prayers, news reading, and mindfulness meditation", icon: Sun },
    { time: "7:45 AM - 12:00 PM", activity: "Academic Periods 1 – 4", description: "Core academic coursework, STEM labs & conceptual discussions", icon: BookOpen },
    { time: "12:00 PM - 1:00 PM", activity: "Lunch & Recreation", description: "Healthy meals, peer interaction, and recreation break", icon: Utensils },
    { time: "1:00 PM - 3:30 PM", activity: "Academic Periods 5 – 8", description: "Practical experiments, language enrichment & sports training", icon: GraduationCap },
    { time: "3:30 PM - 3:45 PM", activity: "Review & Wrap-Up", description: "Diary entries, homework briefing, and orderly pack-up", icon: Bell },
    { time: "3:45 PM - 4:00 PM", activity: "Safe Dispersal", description: "GPS-monitored fleet departures and parent pickups", icon: Bus },
  ];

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



  return (
    <Layout>
      <Helmet>
        <title>Academics & Curriculum | CBSE Programs | Indo American School Jhajjar</title>
        <meta name="description" content="Explore Indo American School Jhajjar's CBSE curriculum from Nursery to Class XII. Special academic programs in Science (Medical/Non-Medical), Commerce & Arts with experienced faculty and practical labs." />
        <meta name="keywords" content="CBSE curriculum Jhajjar, school academics Jhajjar, Science stream Jhajjar, Commerce stream Jhajjar, CBSE school Jhajjar academic excellence, Class 11 12 streams Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/academics" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/academics" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Academics & Curriculum | CBSE Programs | Indo American School Jhajjar" />
        <meta property="og:description" content="Comprehensive CBSE curriculum from Nursery to Class XII with special programs, modern labs, and experienced faculty." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/academics" />
        <meta property="twitter:title" content="Academics & Curriculum | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Comprehensive CBSE curriculum from Nursery to Class XII." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Additional SEO */}
        <meta name="author" content="Indo American School Jhajjar" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="language" content="English" />
        <meta name="geo.region" content="IN-HR" />
        <meta name="geo.placename" content="Jhajjar, Haryana" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Academics & Curriculum - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/academics",
                "description": "CBSE affiliated school offering comprehensive academic programs from Nursery to Class 12th in Jhajjar, Haryana.",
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
                  { "@type": "ListItem", "position": 2, "name": "Academics", "item": "https://indoamericanjjr.com/academics" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[56vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-20">
        <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/15 rounded-full blur-[130px] pointer-events-none" />
        
        <div className="container-custom text-center text-white relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-5 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              CBSE Affiliation #530459 • Nursery to Grade XII
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-5">
              Scholastic <span className="ice-gradient-text">Excellence</span> & Innovation
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
              Nurturing inquiring minds, intellectual bravery, and character fortitude through modern pedagogy from Pre-Primary through Senior Secondary.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {[
              { icon: BookOpen, label: "CBSE Curriculum", value: "Classes I – XII" },
              { icon: Users, label: "Distinguished Mentors", value: "50+ Faculty Members" },
              { icon: Trophy, label: "Board Results", value: "100% Pass Record" },
            ].map((stat, i) => (
              <div key={i} className="glass-card bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center hover:border-sky-400/40 transition-colors">
                <stat.icon className="w-6 h-6 mx-auto mb-2 text-sky-400" />
                <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
                <p className="font-heading font-bold text-lg text-white mt-0.5">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Curriculum Levels */}
      <section id="curriculum-structure" className="section-padding py-20 bg-[#0A0A0C] text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14 max-w-2xl mx-auto"
          >
            <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Academic Framework</span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
              Our Curriculum Structure
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              A meticulously sequenced educational journey cultivating intellect, creative inquiry, and analytical competence.
            </p>
          </motion.div>

          <Tabs defaultValue="Pre-Primary" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-10 bg-transparent h-auto p-0">
              {curriculumLevels.map((level) => (
                <TabsTrigger 
                  key={level.level} 
                  value={level.level}
                  className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all data-[state=active]:bg-sky-400 data-[state=active]:text-slate-950 data-[state=active]:shadow-lg border border-white/15 text-slate-300 hover:text-white"
                >
                  {level.level}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {curriculumLevels.map((level) => (
              <TabsContent key={level.level} value={level.level}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid lg:grid-cols-3 gap-6"
                >
                  <Card className="lg:col-span-2 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl text-white">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center shrink-0">
                          <GraduationCap className="w-7 h-7 text-sky-400" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-heading font-bold text-white">
                            {level.level} <span className="text-sky-400 font-normal text-lg">({level.grades})</span>
                          </CardTitle>
                          <p className="text-xs uppercase tracking-wider text-slate-400 font-medium mt-0.5">Target Age Group: {level.age}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        {level.description}
                      </p>
                      
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-white mb-3">Subjects & Disciplines:</h4>
                        <div className="flex flex-wrap gap-2">
                          {level.subjects.map((subject, i) => (
                            <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-slate-200">
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-white mb-3">Program Highlights:</h4>
                        <ul className="grid sm:grid-cols-2 gap-2.5">
                          {level.highlights.map((highlight, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-[#121217] text-white border border-sky-400/30 rounded-2xl shadow-xl flex flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Target className="w-5 h-5 text-sky-400" />
                        <h3 className="text-lg font-heading font-bold text-white">Target Learning Outcomes</h3>
                      </div>
                      <div className="space-y-3.5 mt-6">
                        {[
                          "Mastery of fundamental academic competencies",
                          "Analytical reasoning and problem-solving agility",
                          "Confident self-expression and bilingual proficiency",
                          "Preparation for competitive entrance benchmarks"
                        ].map((outcome, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-400 text-xs font-bold mt-0.5">
                              {idx + 1}
                            </div>
                            <p className="text-sm text-slate-300 leading-snug">{outcome}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/10">
                      <a 
                        href="/admissions"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                      >
                        Enroll In This Grade
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </Card>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Special Programs */}
      <section id="special-programs" className="section-padding py-20 bg-[#070709] border-y border-white/10 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14 max-w-2xl mx-auto"
          >
            <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Enrichment Curriculum</span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
              Specialized Academic Programs
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Going beyond conventional syllabi to equip students with future-ready skills, competitive acumen, and creative mastery.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialPrograms.map((program, i) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-sky-400/40 hover:shadow-xl transition-all group rounded-2xl">
                  <CardHeader>
                    <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center mb-3.5 group-hover:bg-sky-400 transition-colors">
                      <program.icon className="w-5 h-5 text-sky-400 group-hover:text-slate-950 transition-colors" />
                    </div>
                    <CardTitle className="text-lg font-heading font-bold text-white group-hover:text-sky-300 transition-colors leading-snug">
                      {program.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300/90 text-sm leading-relaxed mb-4 font-normal">{program.description}</p>
                    <ul className="space-y-2 pt-2 border-t border-white/10">
                      {program.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-2 text-[13px] font-medium text-slate-300">
                          <ArrowRight className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="academic-achievements" className="section-padding py-20 bg-[#0A0A0C] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14 max-w-2xl mx-auto"
          >
            <span className="text-sky-400 text-xs uppercase tracking-widest font-semibold">Honors & Accolades</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-white">Our Academic Achievements</h2>
            <p className="text-slate-300 text-sm mt-2 font-normal">Celebrating our scholars whose hard work and relentless dedication make us proud.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card bg-white/[0.03] border border-white/10 rounded-2xl p-5 sm:p-6 hover:border-sky-400/40 transition-all hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center shrink-0 text-sky-400 mt-0.5">
                    <achievement.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-500/10 text-sky-400 border border-sky-400/25 mb-1.5">
                      {achievement.year}
                    </span>
                    <h3 className="font-heading font-semibold text-base text-white mb-1 leading-snug">{achievement.title}</h3>
                    <p className="text-slate-400 text-xs sm:text-[13px] leading-relaxed font-normal">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section id="daily-schedule" className="section-padding py-20 bg-[#070709] border-t border-white/10 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14 max-w-xl mx-auto"
          >
            <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Campus Routine</span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
              Daily School Schedule
            </h2>
            <p className="text-slate-300 text-sm mt-2 font-normal">A balanced rhythm of rigorous academics, athletic exercise, and rejuvenation.</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-3 bottom-3 w-px bg-white/10"></div>
              {dailySchedule.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative flex items-start gap-4 sm:gap-5 pb-6 last:pb-0"
                >
                  <div className="relative z-10 w-12 h-12 rounded-xl bg-[#121217] text-sky-400 border border-sky-400/30 flex items-center justify-center shrink-0 shadow-lg">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl p-4.5 sm:p-5 shadow-lg border border-white/10 flex-1 hover:border-sky-400/40 hover:bg-white/[0.05] transition-all text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-heading font-semibold text-base text-white">{item.activity}</h3>
                      <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-400/25">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs sm:text-[13px] leading-relaxed font-normal">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0A0A0C] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="container-custom text-center relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-4">
              Admissions Open 2026-27
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white mb-4">
              Begin Your Child's Journey of <span className="ice-gradient-text">Excellence</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Give your child the distinct advantage of modern pedagogy, experienced mentorship, and values that last a lifetime.
            </p>
            <a 
              href="/admissions" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 px-8 py-3.5 rounded-full font-black text-sm uppercase tracking-wider shadow-lg shadow-sky-500/20 hover:scale-105 transition-all"
            >
              Apply For Admission 2026-27
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>


    </Layout>
  );
};

export default Academics;


