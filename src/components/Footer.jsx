import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone as PhoneIcon,
  Mail as MailIcon,
  MapPin as MapPinIcon,
  Clock as ClockIcon,
  ArrowRight as ArrowRightIcon,
  Palette as PaletteIcon,
  Printer as PrinterIcon,
  Building as BuildingIcon,
  Heart as HeartIcon
} from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Montserrat font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        .footer-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <footer className="footer-wrapper bg-gradient-to-b from-gray-900 to-black text-white pt-16 pb-8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">EPIC BLISS DESIGNS LTD</h2>
                <p className="text-sm text-gray-400">Design • Print • Branding</p>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted partner for creative design, quality printing, and strategic branding solutions in Nairobi.
              </p>
              <div className="text-sm text-gray-400">
                <ClockIcon size={14} className="inline mr-2 text-[#FF000F]" />
                Average lead time: 3 days • Government registered
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {["Home", "About", "Services", "Blog", "Careers", "Contact", "Gallery"].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => navigate(`/${item.toLowerCase()}`)}
                      className="text-gray-400 hover:text-[#FF000F] transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRightIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Our Services</h3>
              <ul className="space-y-3">
                {[
                  "Corporate Branding",
                  "Print Solutions",
                  "Office Equipment Supply",
                  "Event Branding",
                  "Promotional Products",
                  "Government Supply"
                ].map((service) => (
                  <li key={service}>
                    <button 
                      onClick={() => navigate("/services")}
                      className="text-gray-400 hover:text-[#FF000F] transition-colors text-sm"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPinIcon size={18} className="text-[#FF000F] mt-1" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-sm text-gray-400">
                      Ground Floor, Lords Dagia House<br />
                      Off Kirinyaga Road, Nairobi
                    </p>
                  </div>
                </div>
                
                {/* Primary Phone */}
                <div className="flex items-center gap-3">
                  <PhoneIcon size={18} className="text-[#FF000F]" />
                  <div>
                    <p className="font-medium">Phone (Primary)</p>
                    <p className="text-sm text-gray-400">+254 725 024 084</p>
                  </div>
                </div>
                
                {/* Secondary Phone */}
                <div className="flex items-center gap-3">
                  <PhoneIcon size={18} className="text-[#FF000F]" />
                  <div>
                    <p className="font-medium">Phone (Secondary)</p>
                    <p className="text-sm text-gray-400">+254 731 767 199</p>
                  </div>
                </div>
                
                {/* Primary Email */}
                <div className="flex items-center gap-3">
                  <MailIcon size={18} className="text-[#FF000F]" />
                  <div>
                    <p className="font-medium">Email (Primary)</p>
                    <p className="text-sm text-gray-400">info@epic.co.ke</p>
                  </div>
                </div>
                
                {/* Secondary Email */}
                <div className="flex items-center gap-3">
                  <MailIcon size={18} className="text-[#FF000F]" />
                  <div>
                    <p className="font-medium">Email (Secondary)</p>
                    <p className="text-sm text-gray-400">epicblissdesignsltd@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-gray-800 text-center">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                &copy; {currentYear} EPIC BLISS DESIGNS LTD. All rights reserved.
              </p>
              <p className="text-gray-400 text-sm mt-4 md:mt-0 flex items-center gap-2">
                <HeartIcon size={14} className="text-[#FF000F]" />
                Registered under Economic Stimulus Program
              </p>
            </div>
            <div className="mt-4 text-gray-500 text-sm">
              EPIC BLISS / EPIC BRANDS • Since 2009 • P.O. Box 53920 – 00200, Nairobi
            </div>
            <div className="mt-2 text-gray-500 text-xs">
              VAT No: P051365852K • Business Registration No: BN/2022/281230
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;