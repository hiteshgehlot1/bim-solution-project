import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(#0F172A_1px,transparent_1px),linear-gradient(90deg,#0F172A_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
              Get in Touch
            </span>
          </motion.div>
          <h2 className="text-5xl font-black text-slate-900 mb-4">Let's Discuss Your Project</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">Send us your project details. We'll respond within 24 hours with a custom proposal and timeline.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* CONTACT INFO CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="space-y-6"
          >
            {/* EMAIL */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow hover:border-orange-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-600 mb-4">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Email</h3>
              <p className="text-slate-600 text-sm mb-3">hello@manaukhi.com</p>
              <p className="text-xs text-slate-500">Response within 24 hours</p>
            </div>

            {/* PHONE */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow hover:border-orange-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-600 mb-4">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Phone</h3>
              <p className="text-slate-600 text-sm mb-3">+1 (555) 123-4567</p>
              <p className="text-xs text-slate-500">Available 9 AM – 6 PM EST</p>
            </div>

            {/* LOCATION */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow hover:border-orange-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-600 mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Office</h3>
              <p className="text-slate-600 text-sm mb-1">Mumbai, India</p>
              <p className="text-xs text-slate-500">US EST business hours</p>
            </div>

            {/* TRUST BADGE */}
            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl border border-blue-200 p-5 text-center">
              <p className="text-sm font-bold text-slate-900">No Long-Term Commitment</p>
              <p className="text-xs text-slate-600 mt-2">Project-based engagement. Flexibility you can trust.</p>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-lg"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-slate-400"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Company Name *</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-slate-400"
                  placeholder="Your Engineering Firm"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-slate-400"
                  placeholder="john@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-slate-400"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-900 mb-2">Project Type *</label>
              <select
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              >
                <option>Select a service...</option>
                <option>BIM Coordination</option>
                <option>Revit Modeling</option>
                <option>Shop Drawings</option>
                <option>Structural Detailing</option>
                <option>Tekla Modeling</option>
                <option>Construction Documents</option>
              </select>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-900 mb-2">Project Details *</label>
              <textarea
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-slate-400 resize-none"
                placeholder="Tell us about your project, timeline, and specific requirements..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-lg font-bold shadow-lg shadow-orange-600/30 transition-all hover:shadow-orange-600/50 hover:translate-y-[-2px]"
            >
              Send Project Details
              <Send size={18} />
            </button>

            <p className="text-xs text-slate-500 text-center mt-4">We'll respond to your inquiry within 24 business hours.</p>
          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;