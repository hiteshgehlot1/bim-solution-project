import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projectData = [
  { 
    title: "Multi-Story Commercial Tower", 
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    tags: ["Revit", "BIM", "Coordination"],
    description: "Complete structural model and coordination on 45-story mixed-use tower in Manhattan."
  },
  { 
    title: "Bridge Retrofit Project", 
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    tags: ["Shop Drawings", "Tekla", "Detailing"],
    description: "Detailed shop drawings and connection design for major highway bridge reinforcement."
  },
  { 
    title: "Industrial Facility Modeling", 
    image: "https://images.unsplash.com/photo-1529119368493-780c5c2c67b2?auto=format&fit=crop&w=1200&q=80",
    tags: ["Tekla", "Fabrication", "3D Model"],
    description: "Full steel structure detailing and NC files for large-scale industrial manufacturing complex."
  },
  { 
    title: "Healthcare Expansion", 
    image: "https://images.unsplash.com/photo-1529088740247-3ea0cee77b95?auto=format&fit=crop&w=1200&q=80",
    tags: ["Revit", "Documentation", "MEP Coord"],
    description: "Comprehensive BIM coordination and construction documents for hospital addition project."
  },
  { 
    title: "Institutional Building Complex", 
    image: "https://images.unsplash.com/photo-1570980558425-642ec43be5a4?auto=format&fit=crop&w=1200&q=80",
    tags: ["Architecture", "Detailing", "Schedules"],
    description: "Reinforced concrete detailing and rebar schedules for university research facility."
  },
  { 
    title: "Data Center Infrastructure", 
    image: "https://images.unsplash.com/photo-1519996524881-673d5a2f1b36?auto=format&fit=crop&w=1200&q=80",
    tags: ["Steel", "Tekla", "Design"],
    description: "Structural design and modeling for secure, mission-critical data center facilities."
  }
];

function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Portfolio
            </span>
          </motion.div>
          <h2 className="text-5xl font-black mb-4">Recent Project Highlights</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">Proven expertise across commercial, institutional, and industrial sectors. Each project demonstrates our commitment to precision and timeline delivery.</p>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectData.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="relative h-72 overflow-hidden bg-slate-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>

              {/* CONTENT OVERLAY */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-orange-600 text-white text-xs font-semibold rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="space-y-3">
                  <p className="text-sm text-slate-200 leading-relaxed">{project.description}</p>
                  <button className="inline-flex items-center gap-2 text-orange-400 font-bold hover:text-orange-300 transition-colors">
                    View Details <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>

              {/* STATIC OVERLAY WITH TITLE */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 group-hover:opacity-0 transition-opacity">
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;