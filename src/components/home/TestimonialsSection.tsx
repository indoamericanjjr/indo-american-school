import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star, Sparkles } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Mrs. Priya Sharma",
    role: "Parent of Class VIII Student",
    content: "As a parent, I'm incredibly impressed with how Indo American School has transformed my child's confidence and academic performance. The teachers are dedicated and the school's holistic approach has helped my child excel in both studies and extracurricular activities.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "Class XII Student",
    content: "The comprehensive curriculum and dedicated faculty have prepared me well for competitive exams. The school's focus on holistic development has helped me grow academically and personally.",
    rating: 5,
  },
  {
    id: 3,
    name: "Mr. Rajesh Kumar",
    role: "Parent of Class X Student",
    content: "The school's emphasis on character building and ethical values alongside academic excellence has made a tremendous difference in my child's development. Indo American School doesn't just teach subjects, it shapes responsible citizens.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sneha Gupta",
    role: "Class X Student",
    content: "The extracurricular activities and leadership programs have helped me develop skills beyond academics. Indo American School truly nurtures well-rounded individuals.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0C] relative overflow-hidden text-white border-y border-white/10">
      {/* Ambient Lighting & Radial Dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.04] pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-400 text-xs uppercase tracking-[0.2em] font-semibold mb-4 shadow-inner mx-auto">
            <Sparkles size={13} />
            Voices of Trust
          </div>
          <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-4">
            Endorsed by Our <span className="ice-gradient-text">Parent Community</span>
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed px-4">
            Discover why generations of families across Jhajjar trust Indo American School for character building and academic mastery.
          </p>
        </motion.div>

        {/* Testimonials Bento Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory pb-8 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 gap-5 md:gap-6 hide-scrollbar md:overflow-visible md:pb-0 pt-0">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group min-w-[280px] w-[85vw] sm:min-w-[350px] sm:w-[350px] md:w-auto snap-center shrink-0"
            >
              <div className="rounded-3xl p-6 sm:p-8 h-full flex flex-col bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-sky-400/40 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300 shadow-xl">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-sky-500/10 text-sky-400 font-heading font-black flex items-center justify-center text-sm border border-sky-400/25 shadow-inner">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-white text-sm sm:text-[15px]">{testimonial.name}</h4>
                      <p className="text-[11px] sm:text-xs text-sky-400/90 font-medium">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-sky-400 text-sky-400" />
                    ))}
                  </div>
                </div>

                <div className="relative flex-1 flex items-start">
                  <Quote className="absolute -top-2 -left-1 text-sky-400/20 shrink-0" size={26} />
                  <p className="text-slate-300 pl-7 leading-relaxed text-xs sm:text-sm font-normal italic">
                    "{testimonial.content}"
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CSS for hiding scrollbar */}
        <style dangerouslySetInnerHTML={{__html: `
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}} />
      </div>
    </section>
  );
};

export default TestimonialsSection;
