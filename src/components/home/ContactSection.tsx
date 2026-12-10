import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useMemo, memo } from "react";
import { Send, MapPin, Phone, Mail, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    student_name: "",
    class_interested: "",
    subject: "",
    message: ""
  });
  const [formErrors, setFormErrors] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: ""
  });

  const validateForm = () => {
    let isValid = true;
    const errors = { ...formErrors };

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
      isValid = false;
    } else {
      errors.name = "";
    }

    if (!formData.phone.trim() || formData.phone.length < 10) {
      errors.phone = "Valid phone number (10+ digits) required";
      isValid = false;
    } else {
      errors.phone = "";
    }

    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Valid email is required";
      isValid = false;
    } else {
      errors.email = "";
    }

    if (!formData.subject) {
      errors.subject = "Please select a subject";
      isValid = false;
    } else {
      errors.subject = "";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters";
      isValid = false;
    } else {
      errors.message = "";
    }

    setFormErrors(errors);
    return isValid;
  };

  const contactItems = useMemo(() => [
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Indo American School, Agrasen Chowk, Jhajjar, Haryana - 124103",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 9813288030",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "american.indo2@gmail.com",
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "Monday - Saturday: 9:00 AM - 4:00 PM",
    },
  ], []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    const data = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      student_name: formData.student_name,
      class_interested: formData.class_interested,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      const res = await fetch('/api/contact-messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast({
          title: "Message Sent!",
          description: "Thank you for contacting us. We will get back to you soon.",
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          student_name: "",
          class_interested: "",
          subject: "",
          message: ""
        });
        setFormErrors({
          name: "",
          phone: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        const errorData = await res.json();
        const errorMessage = errorData.errors?.[0]?.msg || errorData.message || errorData.error || "Failed to send message";
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Error",
        description: "Network error",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden text-white border-t border-white/10">
      {/* Background Radial Dots & Hyper-Ice Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-14">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner">
              <Sparkles size={13} />
              Direct Communication
            </div>
            <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
              Connect With Our <span className="ice-gradient-text">Admissions Desk</span>
            </h2>
            <p className="text-slate-300 mt-3 mb-8 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
              Have questions about admissions, streams, bus transport, or fee schedules? Our counselors are available Monday through Saturday.
            </p>

            <div className="space-y-3.5 mb-8 text-left">
              {contactItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="flex gap-4 items-center bg-white/[0.03] backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-lg hover:border-sky-400/40 hover:bg-white/[0.06] transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <item.icon className="text-sky-400 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden h-56 sm:h-64 bg-slate-900 border border-white/10 shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d877.3!2d76.6657895!3d28.6069319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d705d0aaa6f51%3A0x6dab0682621cd15e!2sIndo%20American%20School!5e0!3m2!1sen!2sin!4v1723000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School Location"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mt-6 lg:mt-0"
          >
            <div className="bg-[#121217] backdrop-blur-2xl rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-white/10">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-1.5">Send an Official Enquiry</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6 md:mb-8 font-normal">Fill the form below and our coordinators will reach out promptly.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex justify-between">
                      <span>Parent Name *</span>
                      {formErrors.name && <span className="text-rose-400 text-xs normal-case">{formErrors.name}</span>}
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      className={`bg-white/5 border-white/15 text-white placeholder:text-slate-500 rounded-xl focus:border-sky-400 focus:ring-sky-400/20 ${formErrors.name ? "border-rose-500" : ""}`}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z\s]*$/.test(value)) {
                          setFormData({ ...formData, name: value });
                          if (formErrors.name) setFormErrors({ ...formErrors, name: "" });
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex justify-between">
                      <span>Phone Number *</span>
                      {formErrors.phone && <span className="text-rose-400 text-xs normal-case">{formErrors.phone}</span>}
                    </label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      className={`bg-white/5 border-white/15 text-white placeholder:text-slate-500 rounded-xl focus:border-sky-400 focus:ring-sky-400/20 ${formErrors.phone ? "border-rose-500" : ""}`}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[0-9\s+]*$/.test(value)) {
                          setFormData({ ...formData, phone: value });
                          if (formErrors.phone) setFormErrors({ ...formErrors, phone: "" });
                        }
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex justify-between">
                    <span>Email Address *</span>
                    {formErrors.email && <span className="text-rose-400 text-xs normal-case">{formErrors.email}</span>}
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    className={`bg-white/5 border-white/15 text-white placeholder:text-slate-500 rounded-xl focus:border-sky-400 focus:ring-sky-400/20 ${formErrors.email ? "border-rose-500" : ""}`}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (formErrors.email) setFormErrors({ ...formErrors, email: "" });
                    }}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="student-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Student Name</label>
                    <Input
                      id="student-name"
                      name="student_name"
                      autoComplete="name"
                      placeholder="Enter student name"
                      value={formData.student_name}
                      className="bg-white/5 border-white/15 text-white placeholder:text-slate-500 rounded-xl focus:border-sky-400 focus:ring-sky-400/20"
                      onChange={(e) => {
                        const value = e.target.value;
                        if (/^[a-zA-Z\s]*$/.test(value)) {
                          setFormData({ ...formData, student_name: value });
                        }
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="class-interested" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Class Interested</label>
                    <select
                      id="class-interested"
                      name="class_interested"
                      value={formData.class_interested}
                      onChange={(e) => setFormData({ ...formData, class_interested: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-[#0C0D11] text-white px-3 py-2 text-sm focus:border-sky-400 focus:ring-1 focus:ring-sky-400/20 h-10"
                    >
                      <option value="" className="bg-[#0C0D11] text-white">Select Class</option>
                      <option value="nursery" className="bg-[#0C0D11] text-white">Nursery</option>
                      <option value="lkg" className="bg-[#0C0D11] text-white">LKG</option>
                      <option value="ukg" className="bg-[#0C0D11] text-white">UKG</option>
                      <option value="1" className="bg-[#0C0D11] text-white">Class I</option>
                      <option value="2" className="bg-[#0C0D11] text-white">Class II</option>
                      <option value="3" className="bg-[#0C0D11] text-white">Class III</option>
                      <option value="4" className="bg-[#0C0D11] text-white">Class IV</option>
                      <option value="5" className="bg-[#0C0D11] text-white">Class V</option>
                      <option value="6" className="bg-[#0C0D11] text-white">Class VI</option>
                      <option value="7" className="bg-[#0C0D11] text-white">Class VII</option>
                      <option value="8" className="bg-[#0C0D11] text-white">Class VIII</option>
                      <option value="9" className="bg-[#0C0D11] text-white">Class IX</option>
                      <option value="10" className="bg-[#0C0D11] text-white">Class X</option>
                      <option value="11" className="bg-[#0C0D11] text-white">Class XI</option>
                      <option value="12" className="bg-[#0C0D11] text-white">Class XII</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex justify-between">
                    <span>Subject *</span>
                    {formErrors.subject && <span className="text-rose-400 text-xs normal-case">{formErrors.subject}</span>}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      if (formErrors.subject) setFormErrors({ ...formErrors, subject: "" });
                    }}
                    className={`w-full rounded-xl border bg-[#0C0D11] text-white px-3 py-2 text-sm focus:border-sky-400 focus:ring-1 focus:ring-sky-400/20 h-10 ${formErrors.subject ? "border-rose-500" : "border-white/15"}`}
                  >
                    <option value="" className="bg-[#0C0D11] text-white">Select Subject</option>
                    <option value="admission" className="bg-[#0C0D11] text-white">Admission Enquiry</option>
                    <option value="book-visit" className="bg-[#0C0D11] text-white">Book Campus Visit</option>
                    <option value="fee" className="bg-[#0C0D11] text-white">Fee Structure</option>
                    <option value="transport" className="bg-[#0C0D11] text-white">Transport Facility</option>
                    <option value="academics" className="bg-[#0C0D11] text-white">Academics & Stream</option>
                    <option value="other" className="bg-[#0C0D11] text-white">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex justify-between">
                    <span>Message *</span>
                    {formErrors.message && <span className="text-rose-400 text-xs normal-case">{formErrors.message}</span>}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Type your query or message here..."
                    rows={4}
                    value={formData.message}
                    className={`bg-white/5 border-white/15 text-white placeholder:text-slate-500 rounded-xl focus:border-sky-400 focus:ring-sky-400/20 ${formErrors.message ? "border-rose-500" : ""}`}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (formErrors.message) setFormErrors({ ...formErrors, message: "" });
                    }}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full py-6 rounded-2xl bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-black text-sm shadow-lg shadow-sky-500/20 transition-all"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">⏳</span> Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send size={16} /> Send Official Enquiry
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default memo(ContactSection);
