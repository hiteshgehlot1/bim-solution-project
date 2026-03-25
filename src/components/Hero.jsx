import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

function Hero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <section id="home" className="relative pt-24 pb-32 overflow-hidden bg-gradient-to-b from-slate-900 via-blue-900 to-slate-950">
      {/* BACKGROUND ENGINEERING BLUEPRINT EFFECT */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-12 lg:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-white z-10"
          >
            <div className="space-y-4">
              <motion.div
                {...fadeInUp}
                className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 text-orange-200 px-4 py-2 rounded-full text-sm font-semibold"
              >
                <CheckCircle2 size={16} />
                AISC & ACI Compliant Services
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl lg:text-6xl font-black leading-tight"
              >
                Structural Engineering Expertise, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">Without the Overhead</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-xl text-slate-200 max-w-2xl leading-relaxed"
              >
                MANAUKHI provides on-demand BIM coordination, shop drawings, Revit/Tekla modeling, and construction documentation. Trusted by US firms for fast delivery, full US code compliance, and seamless remote collaboration.
              </motion.p>
            </div>

            {/* CTA BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-bold shadow-xl shadow-orange-600/30 transition-all hover:shadow-orange-600/50 hover:translate-y-[-2px]">
                Request a Quote
                <ArrowRight size={18} />
              </button>
              <a href="#projects" className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-orange-400 text-white/90 hover:text-orange-300 px-6 py-3 rounded-lg font-bold transition-all">
                View Our Work
              </a>
            </motion.div>

            {/* TRUST INDICATORS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 pt-6 text-sm"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>10+ years delivering results</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>100+ successful projects</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>No long-term contracts</span>
              </div>
            </motion.div>
          </motion.div>

          {/* VISUAL ELEMENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
                alt="Structural engineering visualization"
                className="rounded-2xl shadow-2xl border border-white/10"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-slate-900/50 via-transparent to-transparent"></div>
              
              {/* FLOATING STATS */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-xl shadow-2xl border border-slate-200"
              >
                <p className="text-2xl font-black text-slate-900">30 Days</p>
                <p className="text-sm text-slate-600">Average Project Turnaround</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;