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
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden text-white">
      {/* Background Radial Dots & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[500px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-14 items-center">
          {/* Left - Admission Process */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="text-center lg:text-left mb-8 md:mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
                <Sparkles size={13} />
                Admissions Roadmap
              </div>
              <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
                Four Steps to <span className="ice-gradient-text">Enrollment</span>
              </h2>
              <p className="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
                A transparent, supportive, and parent-friendly admission process designed for seamless entry into the IAS student fraternity.
              </p>
            </div>

            <div className="space-y-4">
              {admissionSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-2xl hover:border-sky-400/40 hover:bg-white/[0.06] transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-all shadow-inner">
                    <step.icon size={22} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sky-400 font-extrabold text-[10px] uppercase tracking-wider bg-sky-500/10 px-2 py-0.5 rounded-md border border-sky-400/25">
                        Step 0{index + 1}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-white text-sm sm:text-base leading-snug group-hover:text-sky-300 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-snug mt-0.5">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Premium CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 mb-4 lg:mb-0"
          >
            <div className="bg-[#121217] rounded-3xl p-7 sm:p-9 md:p-11 text-white relative overflow-hidden shadow-2xl border border-white/15">
              {/* Radial Glows */}
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-indigo-600/15 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-500/15 text-sky-400 border border-sky-400/30 rounded-full text-xs font-black uppercase tracking-wider mb-6">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                  Academic Session 2026-27
                </span>
                
                <h3 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl mb-4 leading-tight">
                  Empower Your Child's Future <span className="ice-gradient-text">Today</span>
                </h3>
                
                <p className="text-slate-300 mb-6 text-sm sm:text-base leading-relaxed max-w-md">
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

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button asChild size="lg" className="w-full sm:flex-1 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-black py-6 text-sm rounded-full shadow-lg shadow-sky-500/20 transition-all">
                    <Link to="/admissions" className="flex items-center justify-center gap-2">
                      <span>Apply Online Now</span>
                      <ArrowRight size={16} />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="w-full sm:flex-1 border-white/15 text-white hover:bg-white/[0.08] hover:border-sky-400/40 font-bold py-6 text-sm rounded-full transition-all bg-white/[0.03] backdrop-blur-md">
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
