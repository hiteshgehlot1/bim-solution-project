import { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from '../assets/logo.jpeg';

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["home","services","projects","about","contact"];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-2.5">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-18 w-auto object-contain"
          />
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex gap-1 text-slate-700 font-medium">
          {links.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={600}
              className="cursor-pointer px-4 py-2 rounded-lg hover:text-orange-600 hover:bg-orange-50 transition-all capitalize text-sm"
            >
              {item}
            </Link>
          ))}
        </div>


        {/* MOBILE MENU BUTTON */}
        <button onClick={() => setOpen((v) => !v)} className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200">
          <div className="px-6 py-4 space-y-2">
            {links.map((item) => (
              <Link
                key={item}
                to={item}
                smooth={true}
                duration={500}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-slate-700 font-medium hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all capitalize"
              >
                {item}
              </Link>
            ))}
            <button className="w-full mt-4 bg-orange-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-orange-700" onClick={() => setOpen(false)}>
              Get Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;