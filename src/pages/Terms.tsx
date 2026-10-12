import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ChevronRight, FileText } from "lucide-react";

const Terms = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using Indo American School's website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use this site."
    },
    {
      title: "2. Use License",
      content: "Permission is granted to temporarily download one copy of the materials on Indo American School's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:",
      list: [
        "Modify or copy the materials",
        "Use the materials for any commercial purpose or public display",
        "Attempt to decompile or reverse engineer any software on the website",
        "Remove any copyright or proprietary notations from the materials",
        "Transfer the materials to another person or mirror the materials on any server"
      ]
    },
    {
      title: "3. Disclaimer",
      content: "The materials on Indo American School's website are provided on an 'as is' basis. Indo American School makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights."
    },
    {
      title: "4. Limitations",
      content: "In no event shall Indo American School or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Indo American School's website."
    },
    {
      title: "5. Accuracy of Materials",
      content: "The materials appearing on Indo American School's website could include technical, typographical, or photographic errors. Indo American School does not warrant that any of the materials on its website are accurate, complete, or current. Indo American School may make changes to the materials contained on its website at any time without notice."
    },
    {
      title: "6. Links",
      content: "Indo American School has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Indo American School of the site. Use of any such linked website is at the user's own risk."
    },
    {
      title: "7. Modifications",
      content: "Indo American School may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service."
    },
    {
      title: "8. Governing Law",
      content: "These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in Jhajjar, Haryana, India."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Terms of Service | Indo American School Jhajjar</title>
        <meta name="description" content="Read the terms and conditions for using the Indo American School Jhajjar website. Understand our policies and user agreements." />
        <link rel="canonical" href="https://indoamericanjjr.com/terms" />
      </Helmet>
      <Layout>
        {/* ── Hero ── */}
        <section className="relative min-h-[36vh] md:min-h-[40vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-16">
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
              <span className="text-sky-400 font-semibold">Terms of Service</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
                <FileText size={13} />
                User Agreement
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
                Terms of <span className="ice-gradient-text">Service</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
                Please read our terms and conditions carefully before using our website.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Content ── */}
        <section className="py-16 bg-[#070709] border-t border-white/10">
          <div className="container-custom max-w-4xl mx-auto">
            <div className="space-y-6">
              {sections.map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-6 md:p-8 hover:border-sky-400/30 transition-colors"
                >
                  <h2 className="text-lg font-heading font-extrabold text-white mb-3">{section.title}</h2>
                  <p className="text-sm text-slate-300/80 leading-relaxed">{section.content}</p>
                  {section.list && (
                    <ul className="mt-3 space-y-1.5">
                      {section.list.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-slate-300/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Terms;
