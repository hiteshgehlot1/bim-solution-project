import { Mail, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* FOOTER GRID */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          
          {/* COMPANY INFO */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-white">MANAUKHI</span>
            </div>
            <p className="text-sm">BIM Solutions for US structural engineering firms.</p>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-orange-400 transition-colors">BIM Coordination</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">Revit Modeling</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">Shop Drawings</a></li>
              <li><a href="#services" className="hover:text-orange-400 transition-colors">Tekla Modeling</a></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-orange-400 transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-orange-500" />
                <span className="text-sm">hello@manaukhi.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-orange-500" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 MANAUKHI BIM Solutions. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-orange-400 transition-colors">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;