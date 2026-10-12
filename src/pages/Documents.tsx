import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Download, ExternalLink, Shield, BookOpen, Users, Building, Home, ChevronRight, Sparkles } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDownload = (docTitle: string) => {
    toast.message("Download Started", {
      description: `Downloading ${docTitle}...`,
      icon: <FileText className="h-4 w-4" />,
    });
  };

  useEffect(() => {
    fetch('/api/documents')
      .then(res => res.json())
      .then(data => {
        setDocuments(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const categoryInfo: Record<string, { icon: typeof Shield; accent: string }> = {
    "Mandatory Disclosure": { icon: Shield, accent: "from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-400" },
    "Safety & Infrastructure": { icon: Building, accent: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-400" },
    "Academic & Administrative": { icon: BookOpen, accent: "from-purple-500/20 to-purple-600/5 border-purple-500/30 text-purple-400" },
    "Governance & Committees": { icon: Users, accent: "from-orange-500/20 to-orange-600/5 border-orange-500/30 text-orange-400" },
  };

  const groupedDocuments = documents.reduce((acc: any, doc: any) => {
    if (!acc[doc.category]) acc[doc.category] = [];
    acc[doc.category].push(doc);
    return acc;
  }, {});

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-[#0A0A0C] flex items-center justify-center">
          <div className="animate-spin w-10 h-10 border-4 border-sky-400 border-t-transparent rounded-full"></div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Fee Structure PDF & CBSE Mandatory Disclosures | Indo American School Jhajjar</title>
        <meta name="description" content="Access Fee Structure PDF, official CBSE mandatory disclosures, school safety certificates, academic policies, and administrative documents for Indo American School Jhajjar. Transparency as per RTE Act." />
        <meta name="keywords" content="Fee Structure JJR PDF, Fee_Structure_JJR.pdf, CBSE mandatory disclosure Jhajjar, school documents Jhajjar, school safety certificate Jhajjar, RTE compliance school" />
        <link rel="canonical" href="https://indoamericanjjr.com/documents" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/documents" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Fee Structure PDF & CBSE Mandatory Disclosures | Indo American School Jhajjar" />
        <meta property="og:description" content="Official school documents, fee structure PDF, and disclosures as per CBSE guidelines." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/documents" />
        <meta property="twitter:title" content="Fee Structure & CBSE Mandatory Disclosures | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Official school documents and fee disclosures as per CBSE guidelines." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "name": "Fee Structure & Mandatory Disclosures - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/documents",
                "description": "Public documentation, fee structure PDF, and mandatory disclosures of Indo American School Jhajjar.",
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
                  { "@type": "ListItem", "position": 2, "name": "Documents & Disclosures", "item": "https://indoamericanjjr.com/documents" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        {/* ── Hero Section ── */}
        <section className="relative min-h-[42vh] md:min-h-[48vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-16">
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
              <span className="text-sky-400 font-semibold">Documents</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                CBSE Compliance • RTE Act
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
                School <span className="ice-gradient-text">Documents</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
                Access all mandatory documents and disclosures as per CBSE guidelines and RTE Act.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Documents by Category ── */}
        <section className="py-16 bg-[#070709] border-t border-white/10">
          <div className="container-custom max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                Official Records
              </span>
              <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
                Mandatory <span className="ice-gradient-text">Disclosures</span>
              </h2>
              <p className="text-slate-400 text-sm mt-3 max-w-lg mx-auto">
                All documents are available for download as per CBSE and Government regulations.
              </p>
            </motion.div>

            <div className="space-y-12">
              {Object.keys(groupedDocuments).map((category, categoryIndex) => {
                const items = groupedDocuments[category];
                const info = categoryInfo[category] || { icon: FileText, accent: "from-sky-500/20 to-sky-600/5 border-sky-400/30 text-sky-400" };
                const CategoryIcon = info.icon;
                return (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 }}
                  >
                    {/* Category Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-b ${info.accent} flex items-center justify-center border`}>
                        <CategoryIcon size={22} />
                      </div>
                      <div>
                        <h3 className="text-xl font-heading font-extrabold text-white">{category}</h3>
                        <p className="text-xs text-slate-400 uppercase tracking-wider">Required disclosures under CBSE guidelines</p>
                      </div>
                    </div>

                    {/* Document Cards */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {items.map((doc: any, docIndex: number) => (
                        <motion.div
                          key={doc.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: (categoryIndex * 0.1) + (docIndex * 0.05) }}
                          className="group rounded-2xl bg-[#121217] backdrop-blur-xl border border-white/10 p-6 hover:border-sky-400/40 hover:scale-[1.01] transition-all duration-300"
                        >
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-11 h-11 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center flex-shrink-0">
                              <FileText className="text-sky-400" size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-heading font-bold text-white text-sm group-hover:text-sky-400 transition-colors line-clamp-2">
                                {doc.title}
                              </h4>
                              {doc.description && (
                                <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{doc.description}</p>
                              )}
                            </div>
                            {doc.required && (
                              <span className="px-2 py-0.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-[9px] uppercase tracking-wider font-bold flex-shrink-0">
                                Required
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-4 text-[11px] text-slate-500 mb-4">
                            {doc.type && (
                              <span className="flex items-center gap-1">
                                <FileText size={11} /> {doc.type}
                              </span>
                            )}
                            {doc.size && <span>{doc.size}</span>}
                            {doc.lastUpdated && <span>Updated: {doc.lastUpdated}</span>}
                          </div>

                          {doc.file_url ? (
                            <a
                              href={doc.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => handleDownload(doc.title)}
                              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-sky-400/15 border border-sky-400/30 text-sky-400 text-sm font-bold hover:bg-gradient-to-r hover:from-sky-400 hover:to-sky-300 hover:text-slate-950 transition-all duration-300"
                            >
                              <Download size={15} />
                              Download Document
                            </a>
                          ) : (
                            <button
                              onClick={() => handleDownload(doc.title)}
                              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 text-sm font-bold hover:bg-sky-400/15 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-300 cursor-pointer"
                            >
                              <Download size={15} />
                              Download Document
                            </button>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* ── Important Notice ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 rounded-2xl bg-gradient-to-b from-sky-500/10 to-indigo-500/5 border border-sky-400/25 p-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-400/15 text-sky-400 flex items-center justify-center flex-shrink-0">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-extrabold text-white mb-2">Important Notice</h3>
                  <p className="text-sm text-slate-300/80 mb-4 leading-relaxed">
                    All documents displayed here are as per the mandatory disclosure requirements under the Right to Education (RTE) Act, 2009 and CBSE guidelines. These documents are regularly updated and verified.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://cbse.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white font-semibold hover:border-sky-400/40 hover:text-sky-400 transition-all"
                    >
                      <ExternalLink size={14} /> CBSE Official Website
                    </a>
                    <a
                      href="https://www.education.gov.in/rte"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white font-semibold hover:border-sky-400/40 hover:text-sky-400 transition-all"
                    >
                      <ExternalLink size={14} /> RTE Guidelines
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 bg-gradient-to-br from-[#070709] via-[#0A0A0C] to-[#121217] border-t border-white/10">
          <div className="container-custom text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Sparkles className="mx-auto mb-4 text-sky-400" size={28} />
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white mb-3">
                Need More <span className="ice-gradient-text">Information?</span>
              </h2>
              <p className="text-slate-400 text-sm mb-8 max-w-lg mx-auto">
                For any queries regarding school documents or admissions, feel free to contact us.
              </p>
              <Link
                to="/contact"
                className="inline-flex px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-sky-400/25 hover:opacity-95 hover:scale-105 transition-all"
              >
                Contact School Office
              </Link>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Documents;
