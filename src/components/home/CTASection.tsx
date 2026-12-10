import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle, Phone, FileText, Calendar, GraduationCap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const admissionSteps = [
  {
    icon: FileText,
    title: "Fill Application Form",
    description: "Complete the online admission application with student credentials and previous marks.",
  },
  {
    icon: Calendar,
    title: "Schedule Assessment",
    description: "Book an interactive assessment slot to determine student aptitude and learning needs.",
  },
  {
    icon: CheckCircle,
    title: "Document Verification",
    description: "Submit original birth certificate, previous report cards, and transfer certificate.",
  },
  {
    icon: GraduationCap,
    title: "Admission Confirmation",
    description: "Receive the official admission letter and complete registration formalities.",
  },
];

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-[#0A0A0C] relative overflow-hidden text-white">
      {/* Background Radial Dots & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[500px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left - Admission Process */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1"
          >
            <div className="text-center lg:text-left mb-8 md:mb-10">
              <div className="eyebrow-badge mb-4">
                <Sparkles size={13} />
                Admissions Roadmap
              </div>
              <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] leading-tight">
                Four Steps to <span className="ice-gradient-text">Enrollment</span>
              </h2>
              <p className="text-slate-300 mt-3.5 text-sm sm:text-base leading-[1.75] max-w-lg mx-auto lg:mx-0 font-normal">
                A transparent, supportive, and parent-friendly admission process designed for seamless entry into the IAS student fraternity.
              </p>
            </div>

            <div className="space-y-4">
              {admissionSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-4 p-4 md:p-4.5 rounded-2xl bg-white/[0.035] backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.08)] hover:border-sky-400/40 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300 ease-spring group"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-400/25 text-sky-400 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:border-sky-400/50 group-hover:bg-sky-400/20 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] shadow-inner">
                    <step.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sky-400 font-bold text-[10px] uppercase tracking-wider bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-400/25">
                        Step 0{index + 1}
                      </span>
                    </div>
                    <h4 className="font-heading font-semibold text-sm sm:text-[15px] text-white leading-snug group-hover:text-sky-300 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed mt-0.5 font-normal">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Premium CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 mb-4 lg:mb-0"
          >
            <div className="bg-[#121217]/90 backdrop-blur-2xl rounded-3xl p-7 sm:p-9 md:p-10 text-white relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.15)] border border-white/15">
              {/* Radial Glows */}
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-indigo-600/15 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/15 text-sky-400 border border-sky-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                  Academic Session 2026-27
                </span>
                
                <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-3.5 leading-snug tracking-[-0.02em]">
                  Empower Your Child's Future <span className="ice-gradient-text">Today</span>
                </h3>
                
                <p className="text-slate-300 mb-6 text-sm sm:text-base leading-relaxed max-w-md font-normal">
                  Join a legacy of toppers, innovators, and leaders. Admissions are currently open from Nursery through Class XII.
                </p>

                <ul className="space-y-3 mb-8 w-full text-left max-w-md mx-auto lg:mx-0 text-sm">
                  {[
                    "CBSE Senior Secondary Affiliation (Code: 530459)",
                    "Science (Med/Non-Med), Commerce & Humanities",
                    "Smart Digital Classrooms & Modern STEM Labs",
                    "Safe GPS-Monitored School Bus Network",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2.5 text-slate-300 font-medium">
                      <CheckCircle className="text-sky-400 shrink-0" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-3.5 w-full">
                  <Button asChild size="lg" className="w-full sm:flex-1 rounded-full px-8 h-12 md:h-13 shadow-[0_4px_25px_rgba(56,189,248,0.3)] hover:shadow-[0_8px_35px_rgba(56,189,248,0.5)] group">
                    <Link to="/admissions" className="flex items-center justify-center gap-2">
                      <span>Apply Online Now</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300 ease-spring" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="w-full sm:flex-1 rounded-full px-7 h-12 md:h-13">
                    <a href="tel:+919813288030" className="flex items-center justify-center gap-2">
                      <Phone size={15} /> Desk Enquiry
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
