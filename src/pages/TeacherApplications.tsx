import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { CheckCircle, FileText, Users, Award, BookOpen, Upload, ArrowRight, GraduationCap, Home, ChevronRight, Sparkles, Briefcase } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TeacherApplications = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    post: "",
    subject: "",
  });

  const [resume, setResume] = useState<File | null>(null);

  const postSubjects: Record<string, string[]> = {
    PGT: ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Computer Science", "Accountancy"],
    TGT: ["Math", "Science", "Social Science", "English", "Hindi", "Sanskrit", "Physical Education"],
    PRT: ["General English", "General Maths", "EVS", "Hindi", "Art", "Music"],
    Librarian: ["Library Management"],
    Counselor: ["Career Counseling", "Student Counseling"]
  };

  const availableSubjects = formData.post ? postSubjects[formData.post] || [] : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('post', formData.post);
      formDataToSend.append('subject', formData.subject);
      if (resume) {
        formDataToSend.append('resume', resume);
      }

      const res = await fetch('/api/teacher-applications', {
        method: 'POST',
        body: formDataToSend,
      });

      if (res.ok) {
        toast({ title: "Application Submitted!", description: "We will review your application and contact you soon." });
        setFormData({ name: "", email: "", phone: "", post: "", subject: "" });
        setResume(null);
      } else {
        const errorData = await res.json();
        const errorMessage = errorData.errors?.[0]?.msg || errorData.message || errorData.error || "Failed to submit application";
        toast({ title: "Error", description: errorMessage, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Network error", variant: "destructive" });
    }
    setIsSubmitting(false);
  };

  const whyTeachHere = [
    { icon: Award, title: "Excellent Reputation", desc: "23+ years of academic excellence", accent: "from-sky-500/20 to-sky-600/5 border-sky-400/30 text-sky-400" },
    { icon: Users, title: "Supportive Community", desc: "Collaborative teaching environment", accent: "from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-400" },
    { icon: BookOpen, title: "Professional Growth", desc: "Continuous learning opportunities", accent: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-400" },
    { icon: CheckCircle, title: "Great Compensation", desc: "Attractive salary packages", accent: "from-purple-500/20 to-purple-600/5 border-purple-500/30 text-purple-400" },
  ];

  const steps = [
    { step: "01", title: "Submit Application", desc: "Complete the form with your details, qualifications, and resume." },
    { step: "02", title: "Initial Review", desc: "Our HR team reviews your application and qualifications." },
    { step: "03", title: "Phone Interview", desc: "Screening call to discuss your background and interest." },
    { step: "04", title: "Demo Class", desc: "Present a sample lesson to demonstrate teaching skills." },
    { step: "05", title: "Final Decision", desc: "Receive offer letter and join our faculty team." },
  ];

  return (
    <>
      <Helmet>
        <title>Current Openings & Teacher Recruitment | Indo American School Jhajjar</title>
        <meta name="description" content="Explore Current Openings for PGT, TGT, PRT teachers, librarian & staff at Indo American School Jhajjar. Apply online with your resume for school teacher job vacancies in Jhajjar, Haryana." />
        <meta name="keywords" content="Current Openings Indo American School, teacher vacancies Jhajjar, school teacher jobs Jhajjar, PGT TGT PRT job Jhajjar, teaching jobs Jhajjar Haryana, school recruitment Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/teacher-applications" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/teacher-applications" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Current Openings & Teacher Recruitment | Indo American School Jhajjar" />
        <meta property="og:description" content="Apply online for teaching positions (PGT, TGT, PRT) at Indo American School Jhajjar. Join our team of dedicated educators." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/teacher-applications" />
        <meta property="twitter:title" content="Current Openings & Teacher Recruitment | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Apply online for teaching positions at Indo American School Jhajjar." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Current Openings - Teacher Recruitment Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/teacher-applications",
                "description": "Current teacher job openings and online application portal for Indo American School Jhajjar.",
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
                  { "@type": "ListItem", "position": 2, "name": "Current Openings", "item": "https://indoamericanjjr.com/teacher-applications" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        {/* ── Hero Section ── */}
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
              <ChevronRight size={13} className="text-white/40" />
              <span className="text-sky-400 font-semibold">Careers</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                Join Our Faculty • Current Openings
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
                Inspire the Next <span className="ice-gradient-text">Generation</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed mb-6">
                Join our team of dedicated educators and make a lasting impact on young minds at Indo American School.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                  <Award className="text-sky-400" size={16} />
                  <span className="text-sm text-white font-semibold">23+ Years Legacy</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                  <GraduationCap className="text-sky-400" size={16} />
                  <span className="text-sm text-white font-semibold">200+ Faculty Members</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Why Teach Here ── */}
        <section className="relative -mt-8 z-20 pb-4">
          <div className="container-custom max-w-5xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {whyTeachHere.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className={`rounded-2xl bg-gradient-to-b ${item.accent} backdrop-blur-xl border p-5 text-center hover:scale-[1.03] transition-transform duration-300`}
                >
                  <item.icon className="mx-auto mb-2" size={22} />
                  <p className="text-sm font-heading font-bold text-white">{item.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Steps Timeline ── */}
        <section className="py-16 bg-[#070709] border-t border-white/10">
          <div className="container-custom max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                Joining Process
              </span>
              <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
                Steps to Become <span className="ice-gradient-text">Our Faculty</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {steps.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="text-center relative"
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-sky-400 to-sky-300 text-slate-950 rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-extrabold text-lg shadow-lg shadow-sky-400/25">
                    {item.step}
                  </div>
                  {/* Connector line */}
                  {i < 4 && (
                    <div className="hidden lg:block absolute top-7 left-[calc(50%+28px)] w-[calc(100%-56px)] h-[2px] bg-gradient-to-r from-sky-400/40 to-white/10" />
                  )}
                  <h3 className="font-heading font-bold text-white text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Application Form ── */}
        <section className="py-16 bg-[#0A0A0C] border-t border-white/10">
          <div className="container-custom max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                Start Your Journey
              </span>
              <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
                Join Our Teaching <span className="ice-gradient-text">Faculty</span>
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-5 gap-8">
              {/* Form - takes 3 columns */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-3 rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-6 md:p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-white/80 mb-1.5 block">Full Name *</label>
                    <Input
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z\s]*$/.test(value)) {
                          setFormData({ ...formData, name: value });
                        }
                      }}
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-sky-400 focus-visible:ring-sky-400 rounded-xl h-11"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-white/80 mb-1.5 block">Email Address *</label>
                      <Input
                        type="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-sky-400 focus-visible:ring-sky-400 rounded-xl h-11"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-white/80 mb-1.5 block">Phone Number *</label>
                      <Input
                        type="tel"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^[0-9\s+]*$/.test(value)) {
                            setFormData({ ...formData, phone: value });
                          }
                        }}
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-sky-400 focus-visible:ring-sky-400 rounded-xl h-11"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-white/80 mb-1.5 block">Post Applying For *</label>
                    <select
                      className="w-full rounded-xl bg-[#1A1A22] border border-white/10 text-white px-3 py-2.5 h-11 focus:border-sky-400 outline-none transition-colors"
                      value={formData.post}
                      onChange={(e) => setFormData({ ...formData, post: e.target.value, subject: "" })}
                      required
                    >
                      <option value="" className="bg-[#121217]">Select Post</option>
                      <option value="PGT" className="bg-[#121217]">PGT</option>
                      <option value="TGT" className="bg-[#121217]">TGT</option>
                      <option value="PRT" className="bg-[#121217]">PRT</option>
                      <option value="Librarian" className="bg-[#121217]">Librarian</option>
                      <option value="Counselor" className="bg-[#121217]">Counselor</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-white/80 mb-1.5 block">Subject Applying For *</label>
                    <select
                      className="w-full rounded-xl bg-[#1A1A22] border border-white/10 text-white px-3 py-2.5 h-11 focus:border-sky-400 outline-none transition-colors disabled:opacity-50"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      disabled={!formData.post}
                    >
                      <option value="" className="bg-[#121217]">{formData.post ? "Select Subject" : "Select post first"}</option>
                      {availableSubjects.map((subject) => (
                        <option key={subject} value={subject} className="bg-[#121217]">{subject}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-white/80 mb-1.5 block">Resume/CV (PDF only) *</label>
                    <div className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:border-sky-400/40 transition-colors">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => setResume(e.target.files?.[0] || null)}
                        className="hidden"
                        id="resume-upload"
                        required
                      />
                      <label htmlFor="resume-upload" className="cursor-pointer">
                        <Upload className="mx-auto mb-2 text-slate-500" size={28} />
                        <p className="text-sm text-slate-400">
                          {resume ? resume.name : "Click to upload your resume (PDF)"}
                        </p>
                      </label>
                    </div>
                    {resume && (
                      <p className="text-xs text-sky-400 mt-2 font-medium">
                        ✓ File selected: {resume.name}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-sm uppercase tracking-wider hover:opacity-95 shadow-lg shadow-sky-400/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                    <ArrowRight size={16} />
                  </button>
                </form>
              </motion.div>

              {/* Info Cards - takes 2 columns */}
              <div className="lg:col-span-2 space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="rounded-2xl bg-gradient-to-b from-sky-500/15 to-sky-600/5 border border-sky-400/25 p-6"
                >
                  <h3 className="font-heading font-bold text-white text-sm flex items-center gap-2 mb-4">
                    <Briefcase className="text-sky-400" size={18} />
                    What We Need
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-sky-400" /> Teaching qualifications (B.Ed / M.Ed)</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-sky-400" /> Subject expertise & passion</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-sky-400" /> Strong communication skills</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-sky-400" /> Minimum 2 years experience</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="rounded-2xl bg-gradient-to-b from-blue-500/15 to-blue-600/5 border border-blue-500/20 p-6"
                >
                  <h3 className="font-heading font-bold text-white text-sm flex items-center gap-2 mb-4">
                    <CheckCircle className="text-blue-400" size={18} />
                    Application Tips
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Be specific about your experience</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Highlight notable achievements</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Include relevant certifications</li>
                    <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Attach a detailed resume</li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="rounded-2xl bg-[#121217] border border-white/10 p-6 text-center"
                >
                  <Sparkles className="mx-auto mb-3 text-sky-400" size={24} />
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Need help with your application? Contact us at{" "}
                    <a href="mailto:american.indo2@gmail.com" className="text-sky-400 hover:underline font-semibold">
                      american.indo2@gmail.com
                    </a>
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default TeacherApplications;
