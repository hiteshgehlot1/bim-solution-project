import { motion } from "framer-motion";
import { Zap, Users, Target, Award } from "lucide-react";

function About() {
  const stats = [
    { label: "Projects Delivered", value: "100+", icon: Target },
    { label: "Years of Excellence", value: "10+", icon: Award },
    { label: "Expert Team", value: "50+", icon: Users },
    { label: "Client Satisfaction", value: "98%", icon: Zap }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(#0F172A_1px,transparent_1px),linear-gradient(90deg,#0F172A_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 items-center">

          {/* TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
                <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                About Us
              </span>
              <h2 className="text-5xl font-black text-slate-900 leading-tight">
                Trusted BIM Partner for US Engineering Firms
              </h2>
            </div>

            <div className="space-y-5 text-lg text-slate-700 leading-relaxed">
              <p>
                MANAUKHI BIM Solutions supports structural engineering firms across the United States with comprehensive BIM services. We deliver shop drawings, construction documents, Revit modeling, detailing, and drafting—enabling you to expand capacity without hiring constraints.
              </p>
              <p>
                <span className="font-bold text-slate-900">Powered by our expert team in India</span>, we provide seamless remote services with fast turnaround, full US standards compliance, and zero long-term commitments. Your firm remains the face of the work. We're the expertise behind the scenes.
              </p>
            </div>

            {/* KEY POINTS */}
            <div className="space-y-3 pt-4">
              {[
                "AISC, ACI, and NFPA compliant design",
                "Revit-to-Tekla workflow expertise",
                "Fast 2-3 week project turnaround",
                "Dedicated support for each engagement"
              ].map((point, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3 text-slate-700"
                >
                  <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-1"></div>
                  <span className="font-medium">{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* VISUAL SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* MAIN IMAGE */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80"
                alt="Engineering team collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-bold text-lg">Global Team, Local Expertise</p>
                <p className="text-sm text-slate-100 mt-1">India-based engineers fluent in US standards</p>
              </div>
            </div>

            {/* STATS GRID */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ translateY: -4 }}
                    className="bg-gradient-to-br from-orange-50 to-white rounded-xl border border-orange-200 p-5 text-center hover:shadow-lg transition-shadow"
                  >
                    <Icon className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                    <p className="text-xs text-slate-600 mt-1">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;