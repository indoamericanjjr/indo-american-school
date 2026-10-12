import Layout from "@/components/layout/Layout";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ChevronRight, Shield } from "lucide-react";

const Privacy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We may collect personal information from you when you visit our website, register for admission, or contact us. This may include your name, email address, phone number, and other relevant details."
    },
    {
      title: "2. How We Use Your Information",
      content: "The information we collect is used to:",
      list: [
        "Process admission applications",
        "Respond to your inquiries",
        "Provide educational services",
        "Send important updates and notifications",
        "Improve our website and services"
      ]
    },
    {
      title: "3. Information Sharing",
      content: "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law."
    },
    {
      title: "4. Data Security",
      content: "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction."
    },
    {
      title: "5. Cookies",
      content: "Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings."
    },
    {
      title: "6. Third-Party Links",
      content: "Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites."
    },
    {
      title: "7. Children's Privacy",
      content: "We are committed to protecting the privacy of children. We do not knowingly collect personal information from children under 13 without parental consent."
    },
    {
      title: "8. Changes to This Policy",
      content: "We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page."
    },
    {
      title: "9. Contact Us",
      content: "If you have any questions about this privacy policy, please contact us at:",
      contact: true
    }
  ];

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Indo American School Jhajjar</title>
        <meta name="description" content="Read the privacy policy of Indo American School Jhajjar. Learn how we collect, use, and protect your personal information." />
        <link rel="canonical" href="https://indoamericanjjr.com/privacy" />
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
              <span className="text-sky-400 font-semibold">Privacy Policy</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
                <Shield size={13} />
                Your Data Matters
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
                Privacy <span className="ice-gradient-text">Policy</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
                Your privacy is important to us. Learn how we handle your information.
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
                  {section.contact && (
                    <div className="mt-3 text-sm text-slate-300/80 space-y-1">
                      <p>Email: <a href="mailto:american.indo2@gmail.com" className="text-sky-400 hover:underline">american.indo2@gmail.com</a></p>
                      <p>Phone: <a href="tel:+919813288030" className="text-sky-400 hover:underline">+91 9813288030</a></p>
                      <p>Address: Indo American School, Agrasen Chowk, Jhajjar, Haryana - 124103</p>
                    </div>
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

export default Privacy;
