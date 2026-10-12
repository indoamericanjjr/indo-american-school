import Layout from "@/components/layout/Layout";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, FileText, Calendar, GraduationCap, Download, Phone, Mail, Clock, Users, Award, BookOpen, ArrowRight, Home, ChevronRight } from "lucide-react";
import { toast } from "sonner";

// Images will be uploaded through admin panel

const Admissions = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({
    student_name: "",
    parent_name: "",
    email: "",
    phone: "",
    class_applied: "",
    additional_info: "",
  });
  
  const [formErrors, setFormErrors] = useState({
    student_name: "",
    parent_name: "",
    email: "",
    phone: "",
    class_applied: "",
  });

  const validateForm = () => {
    let isValid = true;
    const errors = { ...formErrors };

    if (!formData.student_name.trim() || formData.student_name.trim().length < 2) {
      errors.student_name = "Student name must be at least 2 characters";
      isValid = false;
    } else {
      errors.student_name = "";
    }

    if (!formData.parent_name.trim() || formData.parent_name.trim().length < 2) {
      errors.parent_name = "Parent name must be at least 2 characters";
      isValid = false;
    } else {
      errors.parent_name = "";
    }

    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Valid email is required";
      isValid = false;
    } else {
      errors.email = "";
    }

    if (!formData.phone.trim() || formData.phone.length < 10) {
      errors.phone = "Valid phone number (10+ digits) is required";
      isValid = false;
    } else {
      errors.phone = "";
    }

    if (!formData.class_applied) {
      errors.class_applied = "Please select a class";
      isValid = false;
    } else {
      errors.class_applied = "";
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    const toastId = toast.loading("Submitting your enquiry...");

    try {
      const res = await fetch('/api/admission-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success("Application Submitted Successfully!", {
          id: toastId,
          description: "Our admissions team will contact you shortly."
        });
        setFormData({ student_name: "", parent_name: "", email: "", phone: "", class_applied: "", additional_info: "" });
      } else {
        const errorData = await res.json();
        const errorMessage = errorData.errors?.[0]?.msg || errorData.message || errorData.error || "Failed to submit application";
        toast.error("Submission Failed", {
          id: toastId,
          description: errorMessage
        });
      }
    } catch (error) {
      toast.error("Network Error", {
        id: toastId,
        description: "Please check your connection and try again."
      });
    }
    setIsSubmitting(false);
  };

  const admissionSteps = [
    { icon: FileText, title: "Fill Application Form", desc: "Complete the online application form with accurate details", step: 1 },
    { icon: Calendar, title: "Entrance Assessment", desc: "Appear for age-appropriate assessment test", step: 2 },
    { icon: Users, title: "Parent Interview", desc: "Interactive session with school management", step: 3 },
    { icon: CheckCircle, title: "Document Verification", desc: "Submit all required documents for verification", step: 4 },
    { icon: GraduationCap, title: "Admission Confirmation", desc: "Pay fees and complete enrollment process", step: 5 },
  ];

  const feeStructure = [
    { class: "Nursery - UKG", admission: "₹25,000", tuition: "₹3,500/month", annual: "₹15,000" },
    { class: "Class I - V", admission: "₹30,000", tuition: "₹4,000/month", annual: "₹18,000" },
    { class: "Class VI - VIII", admission: "₹35,000", tuition: "₹4,500/month", annual: "₹20,000" },
    { class: "Class IX - X", admission: "₹40,000", tuition: "₹5,000/month", annual: "₹22,000" },
    { class: "Class XI - XII", admission: "₹45,000", tuition: "₹5,500/month", annual: "₹25,000" },
  ];

  const requiredDocs = [
    "Birth Certificate (Original & 2 Copies)",
    "Previous School Transfer Certificate",
    "Report Card / Marksheet of Previous Class",
    "Passport Size Photographs (6 copies)",
    "Aadhar Card of Student & Parents",
    "Caste Certificate (if applicable)",
    "Medical Fitness Certificate",
    "Parent ID Proof (Voter ID / Passport)",
  ];

  const whyChoose = [
    { icon: Award, title: "23+ Years Legacy", desc: "Trusted by thousands of families" },
    { icon: Users, title: "Expert Faculty", desc: "200+ qualified teachers" },
    { icon: BookOpen, title: "CBSE Curriculum", desc: "Comprehensive education" },
    { icon: GraduationCap, title: "95% Results", desc: "Consistent academic excellence" },
  ];

  return (
    <>
      <Helmet>
        <title>Online Fee Collection & Admissions 2026-27 | Indo American School Jhajjar</title>
        <meta name="description" content="Apply for admissions 2026-27 and check online fee details at Indo American School Jhajjar. 5-step admission process, fee structure, required documents, and online enquiry for Nursery to Class XII." />
        <meta name="keywords" content="Online Fee Collection Indo American School, school admission Jhajjar 2026-27, Indo American Jhajjar fee structure, apply online school Jhajjar, admission procedure Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/admissions" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/admissions" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Online Fee Collection & Admissions 2026-27 | Indo American School Jhajjar" />
        <meta property="og:description" content="Join Indo American School Jhajjar. Complete our simple 5-step admission process for Nursery to Class XII and view fee structure online." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/admissions" />
        <meta property="twitter:title" content="Online Fee Collection & Admissions | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Admissions open for session 2026-27 from Nursery to Class XII." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Online Fee Collection & Admissions - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/admissions",
                "description": "Admission guidelines, fee collection details, and online enquiry form for Indo American School Jhajjar.",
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
                  { "@type": "ListItem", "position": 2, "name": "Admissions & Fee", "item": "https://indoamericanjjr.com/admissions" }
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
            <img 
              src="/uploads/DSC_1183.JPG" 
              alt="Admissions at Indo American School" 
              loading="lazy" 
              className="w-full h-full object-cover opacity-20 filter brightness-75" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/90 via-[#0A0A0C]/80 to-[#0A0A0C]" />
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
          </div>

          {/* Breadcrumb */}
          <div className="absolute top-6 left-4 md:left-8 z-10">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/70 text-xs font-medium">
              <Link to="/" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                <Home size={13} />
                <span>Home</span>
              </Link>
              <ChevronRight size={13} className="text-white/40" />
              <span className="text-sky-400 font-semibold">Admissions</span>
            </div>
          </div>

          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto py-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-5 shadow-inner"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              Session 2026-27 • Nursery Through Grade XII
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-white mb-5"
            >
              Begin Your Journey of <span className="ice-gradient-text">Excellence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed"
            >
              Join an institution that shapes principled leaders, innovators, and academic achievers.
            </motion.p>
          </div>
        </section>

        {/* Why Choose Us Bento Bar */}
        <section className="relative z-20 -mt-10 mb-8 container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#121217]/90 backdrop-blur-xl p-5 md:p-6 rounded-2xl border border-white/10 shadow-xl text-center group hover:border-sky-400/40 transition-all hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-400/15 flex items-center justify-center mx-auto mb-3 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                  <item.icon className="text-sky-400 group-hover:text-slate-950 transition-colors" size={22} />
                </div>
                <h3 className="font-heading font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 mt-1 font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Admission Process */}
        <section className="section-padding py-20 bg-[#070709] text-white border-y border-white/10" ref={ref}>
          <div className="container-custom">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">Enrolment Roadmap</span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mt-2">
                5-Step Admission Process
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                A streamlined, transparent pathway from online enquiry to orientation day.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {admissionSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/[0.035] backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-lg text-center relative group hover:border-sky-400/40 hover:shadow-xl transition-all"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-r from-sky-400 to-sky-300 text-slate-950 flex items-center justify-center mx-auto mb-4 font-extrabold text-sm shadow-md">
                    0{step.step}
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-sky-400/15 flex items-center justify-center mx-auto mb-3 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                    <step.icon className="text-sky-400 group-hover:text-slate-950 transition-colors" size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-base text-white mb-1.5">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Form & Documents */}
        <section className="py-20 bg-[#0A0A0C] text-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Application Form */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7 bg-[#121217] backdrop-blur-2xl rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/10"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-3">
                  Online Registration
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-2">
                  Admission Enquiry Form
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-8">
                  Submit candidate details below. Our admissions desk will get in touch within 24 business hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 block">
                        Student Full Name *
                      </label>
                      <Input
                        placeholder="Candidate's name"
                        value={formData.student_name}
                        className={`rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus-visible:ring-sky-400 ${formErrors.student_name ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^[a-zA-Z\s]*$/.test(value)) {
                            setFormData({ ...formData, student_name: value });
                            if (formErrors.student_name) setFormErrors({ ...formErrors, student_name: "" });
                          }
                        }}
                      />
                      {formErrors.student_name && <p className="text-destructive text-xs mt-1">{formErrors.student_name}</p>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 block">
                        Parent / Guardian Name *
                      </label>
                      <Input
                        placeholder="Parent/Guardian's name"
                        value={formData.parent_name}
                        className={`rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus-visible:ring-sky-400 ${formErrors.parent_name ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^[a-zA-Z\s]*$/.test(value)) {
                            setFormData({ ...formData, parent_name: value });
                            if (formErrors.parent_name) setFormErrors({ ...formErrors, parent_name: "" });
                          }
                        }}
                      />
                      {formErrors.parent_name && <p className="text-destructive text-xs mt-1">{formErrors.parent_name}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 block">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        placeholder="contact@parent.com"
                        value={formData.email}
                        className={`rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus-visible:ring-sky-400 ${formErrors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) setFormErrors({ ...formErrors, email: "" });
                        }}
                      />
                      {formErrors.email && <p className="text-destructive text-xs mt-1">{formErrors.email}</p>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 block">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        className={`rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus-visible:ring-sky-400 ${formErrors.phone ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^[0-9\s+]*$/.test(value)) {
                            setFormData({ ...formData, phone: value });
                            if (formErrors.phone) setFormErrors({ ...formErrors, phone: "" });
                          }
                        }}
                      />
                      {formErrors.phone && <p className="text-destructive text-xs mt-1">{formErrors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 block">
                      Class Seeking Admission *
                    </label>
                    <select
                      className={`w-full rounded-xl border bg-[#1A1A22] border-white/15 text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 ${formErrors.class_applied ? "border-destructive" : "border-input"}`}
                      value={formData.class_applied}
                      onChange={(e) => {
                        setFormData({ ...formData, class_applied: e.target.value });
                        if (formErrors.class_applied) setFormErrors({ ...formErrors, class_applied: "" });
                      }}
                    >
                      <option value="">Select Grade / Class</option>
                      {["Nursery", "LKG", "UKG", "Grade I", "Grade II", "Grade III", "Grade IV", "Grade V", "Grade VI", "Grade VII", "Grade VIII", "Grade IX", "Grade X", "Grade XI (Science - Medical)", "Grade XI (Science - Non Medical)", "Grade XI (Commerce)", "Grade XI (Humanities)", "Grade XII (Science)", "Grade XII (Commerce)", "Grade XII (Humanities)"].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {formErrors.class_applied && <p className="text-destructive text-xs mt-1">{formErrors.class_applied}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 block">
                      Additional Information / Queries (Optional)
                    </label>
                    <Textarea
                      placeholder="Any specific educational background, transport requirements, or questions..."
                      rows={3}
                      className="rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus-visible:ring-sky-400"
                      value={formData.additional_info}
                      onChange={(e) => setFormData({ ...formData, additional_info: e.target.value })}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full rounded-xl py-6 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-sm uppercase tracking-wider hover:opacity-95 shadow-lg shadow-sky-400/25 transition-all cursor-pointer" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting Application..." : "Submit Admission Enquiry"}
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </form>
              </motion.div>

              {/* Required Documents & Helpdesk */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5 space-y-6"
              >
                <div className="bg-[#121217] backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 text-white">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-sky-400" />
                    <h3 className="text-xl font-heading font-bold text-white">
                      Mandatory Documentation
                    </h3>
                  </div>
                  <p className="text-slate-400 text-xs mb-4">
                    Please prepare these documents for physical verification during the interview:
                  </p>
                  <ul className="space-y-2.5">
                    {requiredDocs.map((doc, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle className="text-sky-400 shrink-0 mt-0.5" size={16} />
                        <span className="text-xs sm:text-sm text-slate-300 font-medium">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-[#121217] to-[#181820] text-white rounded-3xl p-6 sm:p-8 border border-sky-400/30 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="inline-block px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-[10px] font-bold uppercase tracking-wider mb-3 border border-sky-400/20">
                    Admissions Helpdesk
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white mb-2">Need Guidance?</h3>
                  <p className="text-slate-300 text-xs sm:text-sm mb-6 leading-relaxed">
                    Our dedicated admissions counselors are available Monday through Saturday to answer any curriculum or enrollment questions.
                  </p>
                  
                  <div className="space-y-3.5">
                    <a href="tel:+919813288030" className="flex items-center gap-3 text-sm text-slate-200 hover:text-sky-400 transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-sky-400/15 flex items-center justify-center text-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                        <Phone size={15} />
                      </div>
                      <span className="font-semibold">+91 98132 88030 / +91 94161 62777</span>
                    </a>
                    
                    <a href="mailto:american.indo2@gmail.com" className="flex items-center gap-3 text-sm text-slate-200 hover:text-sky-400 transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-sky-400/15 flex items-center justify-center text-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                        <Mail size={15} />
                      </div>
                      <span>american.indo2@gmail.com</span>
                    </a>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-8 h-8 rounded-lg bg-sky-400/15 flex items-center justify-center text-sky-400">
                        <Clock size={15} />
                      </div>
                      <span>Mon – Sat: 8:00 AM – 3:30 PM IST</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-[#070709] via-[#0A0A0C] to-[#121217] text-white relative overflow-hidden border-t border-white/10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="container-custom text-center relative z-10 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-widest font-semibold mb-4">
              Join Our Community
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-4">
              Invest in a Legacy of Character & <span className="ice-gradient-text">Excellence</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              Experience why hundreds of parents in Jhajjar entrust their children's foundational schooling to Indo American School.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 hover:opacity-95 font-black text-xs uppercase tracking-wider px-8 shadow-xl shadow-sky-400/25 transition-all"
              >
                <Link to="/facilities">
                  <Users size={16} className="mr-2" /> Explore Campus Facilities
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs uppercase tracking-wider px-8 transition-colors"
              >
                <Link to="/contact">
                  <Phone size={16} className="mr-2" /> Schedule Campus Visit
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Admissions;


