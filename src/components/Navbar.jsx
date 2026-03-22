import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Menu as MenuIcon,
  X as CloseIcon,
  Phone as PhoneIcon,
  Mail as MailIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  Grid as GridIcon,
  Briefcase as BriefcaseIcon,
  MessageSquare as MessageIcon,
  Calendar as CalendarIcon,
  Image as ImageIcon  // Added for Gallery
} from "lucide-react";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const logoUrl = "https://firebasestorage.googleapis.com/v0/b/erps-cdea6.firebasestorage.app/o/WhatsApp%20Image%202026-02-26%20at%2012.43.21%20AM.jpeg?alt=media&token=b11fb583-f68e-4711-9269-c5f658d2e124";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  const handleNavigation = (path) => {
    navigate(path);
    closeMenu();
  };

  const navItems = [
    { name: "Home", path: "/", icon: <HomeIcon size={18} /> },
    { name: "About", path: "/about", icon: <InfoIcon size={18} /> },
    { name: "Services", path: "/services", icon: <GridIcon size={18} /> },
    { name: "Gallery", path: "/gallery", icon: <ImageIcon size={18} /> }, // New Gallery link
    { name: "Blog", path: "/blog", icon: <MessageIcon size={18} /> },
    { name: "Careers", path: "/careers", icon: <BriefcaseIcon size={18} /> },
    { name: "Contact", path: "/contact", icon: <PhoneIcon size={18} /> },
  ];

  return (
    <>
      {/* Custom styles for brand color #FF000F */}
      <style>{`
        :root {
          --brand: #FF000F;
        }
        .bg-brand {
          background-color: var(--brand);
        }
        .bg-brand-light {
          background-color: rgba(255, 0, 15, 0.8);
        }
        .bg-brand-lighter {
          background-color: rgba(255, 0, 15, 0.6);
        }
        .bg-brand-very-light {
          background-color: rgba(255, 0, 15, 0.1);
        }
        .text-brand {
          color: var(--brand);
        }
        .text-brand-light {
          color: rgba(255, 0, 15, 0.8);
        }
        .border-brand {
          border-color: var(--brand);
        }
        .from-brand {
          --tw-gradient-from: var(--brand);
          --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(255, 0, 15, 0));
        }
        .to-brand {
          --tw-gradient-to: var(--brand);
        }
        .via-brand {
          --tw-gradient-via: var(--brand);
        }
        .hover\\:bg-brand-light:hover {
          background-color: rgba(255, 0, 15, 0.8);
        }
        .hover\\:text-brand:hover {
          color: var(--brand);
        }
        .group:hover .group-hover\\:text-brand {
          color: var(--brand);
        }
        .group:hover .group-hover\\:bg-brand-very-light {
          background-color: rgba(255, 0, 15, 0.1);
        }
      `}</style>

      <div className="fixed w-full z-50">
        {/* Top Contact Bar */}
        <div className={`bg-gradient-to-r from-brand via-brand to-brand text-white p-2 text-sm font-medium flex justify-center lg:justify-between lg:px-12 items-center transition-all duration-300 ${scrolled ? 'py-1' : 'py-2'}`}>
          <span className="hidden lg:flex items-center gap-2 text-xs">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Nairobi, Kenya • Since 2009
          </span>
          <span className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-2 hover:text-brand-light transition-colors">
              <PhoneIcon size={16} className="text-brand-light" />
              <span className="text-xs">+254 725 024 084</span>
            </div>
            <div className="flex items-center gap-2 hover:text-brand-light transition-colors">
              <MailIcon size={16} className="text-brand-light" />
              <span className="text-xs">info@epic.co.ke</span>
            </div>
          </span>
          <div className="lg:hidden flex items-center gap-2">
            <PhoneIcon size={16} className="text-brand-light" />
            <span className="text-xs">+254 725 024 084</span>
          </div>
        </div>

        {/* Main Navbar */}
        <div className={`bg-white shadow-lg transition-all duration-300 ${scrolled ? 'py-1' : 'py-2'}`}>
          <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
            {/* Logo - shadow removed */}
            <div className="flex items-center">
              <div 
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => handleNavigation("/")}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center transform group-hover:rotate-3 transition-transform duration-300 border-2 border-brand/20">
                    <img 
                      src={logoUrl} 
                      alt="EPIC BLISS DESIGNS Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Removed shadow and blur overlay div */}
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold bg-gradient-to-r from-brand to-brand bg-clip-text text-transparent">
                    EPIC BLISS DESIGNS LTD
                  </span>
                  <span className="text-xs text-gray-600">Design • Print • Branding</span>
                </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavigation(item.path)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:text-brand hover:bg-brand-very-light transition-all duration-200 group"
                >
                  <span className="text-brand group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                </button>
              ))}
              <button 
                onClick={() => handleNavigation("/contact")}
                className="ml-4 px-6 py-2 bg-gradient-to-r from-brand to-brand text-white rounded-lg font-semibold hover:from-brand-light hover:to-brand-light transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2 animate-pulse-slow hover:animate-none"
              >
                <CalendarIcon size={16} />
                Get Quote
              </button>
            </nav>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden cursor-pointer" onClick={toggleMenu}>
              {menu ? (
                <CloseIcon size={24} className="text-brand" />
              ) : (
                <MenuIcon size={24} className="text-brand" />
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed inset-y-0 right-0 w-64 bg-white shadow-2xl transform transition-transform duration-300 z-40 ${
            menu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
                  <img 
                    src={logoUrl} 
                    alt="EPIC BLISS Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-brand">EPIC BLISS</span>
                  <span className="text-xs text-gray-600">Design & Branding</span>
                </div>
              </div>
              <CloseIcon 
                size={20} 
                className="text-gray-500 cursor-pointer" 
                onClick={closeMenu}
              />
            </div>
            <div className="space-y-2">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleNavigation(item.path)}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:text-brand hover:bg-brand-very-light transition-all duration-200"
                >
                  <span className="text-brand">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </button>
              ))}
              <button 
                onClick={() => handleNavigation("/contact")}
                className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-brand to-brand text-white rounded-lg font-semibold hover:from-brand-light hover:to-brand-light transition-all duration-300 flex items-center justify-center gap-2"
              >
                <CalendarIcon size={16} />
                Request Quote
              </button>
            </div>
          </div>
        </div>

        {/* Overlay */}
        {menu && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={closeMenu}
          ></div>
        )}
      </div>
    </>
  );
};

export default Navbar;