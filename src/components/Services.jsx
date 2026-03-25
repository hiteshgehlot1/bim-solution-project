import { motion } from "framer-motion";
import { Building2, Layers, FileText, Pencil, Box, LayoutList } from "lucide-react";

const services = [
  { 
    title: "BIM Coordination", 
    icon: Building2,
    description: "Full model coordination across trades using Revit, detection and resolution of clashes, MEP coordination for structural.",
    features: ["Clash detection", "Trade coordination", "Coordination reports"]
  },
  { 
    title: "Revit Modeling", 
    icon: Layers,
    description: "Precise structural models from architectural drawings, parametric detailing, and construction documentation exports.",
    features: ["Parametric model", "Detail sheets", "BOQ generation"]
  },
  { 
    title: "Shop Drawings", 
    icon: FileText,
    description: "Standards-compliant fabrication and erection drawings with material lists, connection details, and installation specs.",
    features: ["AISC compliant", "Connection details", "Installation specs"]
  },
  { 
    title: "Structural Detailing", 
    icon: Pencil,
    description: "Reinforcement detailing, connection design, schedules, and rebar computations for concrete and steel structures.",
    features: ["Rebar schedules", "Connection design", "Compliance checked"]
  },
  { 
    title: "Tekla Modeling", 
    icon: Box,
    description: "Steel structure detailing using Tekla Structures, 3D visualization, NC files, and fabrication documentation.",
    features: ["3D detailing", "NC files", "Fabrication docs"]
  },
  { 
    title: "Construction Docs", 
    icon: LayoutList,
    description: "Complete construction document packages: schedules, notes, legends, and ADA compliance annotations.",
    features: ["Full sets", "Compliant notes", "Ready to permit"]
  }
];

function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(#0F172A_1px,transparent_1px),linear-gradient(90deg,#0F172A_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
              Core Capabilities
            </span>
          </motion.div>
          <h2 className="text-5xl font-black text-slate-900 mb-4">Services Built for US Firms</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">Each service is engineered for precision, compliance, and seamless integration into your project workflow.</p>
        </div>

        {/* SERVICES GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(15, 23, 42, 0.12)" }}
                className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-orange-300 p-8 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 text-orange-600 mb-5 group-hover:shadow-lg group-hover:shadow-orange-200 transition-all">
                  <Icon size={26} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-5">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;