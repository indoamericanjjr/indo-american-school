import Layout from "@/components/layout/Layout";
import ContactSection from "@/components/home/ContactSection";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Indo American School Jhajjar | Address & Phone</title>
        <meta name="description" content="Contact Indo American School Jhajjar. Find address (Agrasen Chowk / Talao Road, Jhajjar), phone number (+91 98132 88030), email (american.indo2@gmail.com) and map directions." />
        <meta name="keywords" content="Contact Us Indo American School, school address Jhajjar, school phone number Jhajjar, Indo American Jhajjar location, school enquiry Jhajjar" />
        <link rel="canonical" href="https://indoamericanjjr.com/contact" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indoamericanjjr.com/contact" />
        <meta property="og:site_name" content="Indo American School Jhajjar" />
        <meta property="og:title" content="Contact Us | Indo American School Jhajjar" />
        <meta property="og:description" content="Get in touch with Indo American School Jhajjar. Located at Agrasen Chowk / Talao Road, Jhajjar, Haryana." />
        <meta property="og:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indoamericanjjr.com/contact" />
        <meta property="twitter:title" content="Contact Us | Indo American School Jhajjar" />
        <meta property="twitter:description" content="Get in touch with Indo American School Jhajjar." />
        <meta property="twitter:image" content="https://indoamericanjjr.com/professional_enhanced_school_result.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "name": "Contact Us - Indo American School Jhajjar",
                "url": "https://indoamericanjjr.com/contact",
                "mainEntity": {
                  "@type": "School",
                  "name": "Indo American School Jhajjar",
                  "telephone": "+91 98132 88030",
                  "email": "american.indo2@gmail.com",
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
                  { "@type": "ListItem", "position": 2, "name": "Contact Us", "item": "https://indoamericanjjr.com/contact" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <Layout>
        <section className="relative min-h-[42vh] md:min-h-[48vh] flex items-center justify-center overflow-hidden bg-[#0A0A0C] py-16">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-25 pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Breadcrumb */}
          <div className="absolute top-6 left-4 md:left-8 z-10">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/70 text-xs font-medium">
              <a href="/" className="flex items-center gap-1 hover:text-sky-400 transition-colors">
                <span>Home</span>
              </a>
              <span className="text-white/40">/</span>
              <span className="text-sky-400 font-semibold">Contact Us</span>
            </div>
          </div>

          <div className="container-custom text-center text-white relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              Agrasen Chowk / Talao Road • Jhajjar, Haryana
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight mb-4 text-white">
              Connect With <span className="ice-gradient-text">Our Campus</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
              We welcome prospective parents, scholars, and visitors. Reach out for admissions, inquiries, or guided campus visits.
            </p>
          </div>
        </section>
        <ContactSection />
      </Layout>
    </>
  );
};

export default Contact;


