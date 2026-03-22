import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';

const App = () => {
  const [chatVisible, setChatVisible] = useState(false);
  const location = useLocation();
  const chatModalRef = useRef(null);
  const whatsappButtonRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && chatVisible) {
        setChatVisible(false);
      }
    };

    const handleClickOutside = (event) => {
      const clickedWhatsAppButton = event.target.closest('.whatsapp-button') || 
                                    (whatsappButtonRef.current && whatsappButtonRef.current.contains(event.target));
      
      if (chatVisible && 
          chatModalRef.current && 
          !chatModalRef.current.contains(event.target) && 
          !clickedWhatsAppButton) {
        setChatVisible(false);
      }
    };

    if (chatVisible) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [chatVisible]);

  const handleWhatsAppClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setChatVisible(prev => !prev);
  };

  const openWhatsApp = (message = '') => {
    const phoneNumber = '254731767199';
    const defaultMessage = 'Hello EPIC BLISS DESIGNS LTD, I would like to inquire about your design and branding services.';
    const finalMessage = message || defaultMessage;
    const encodedMessage = encodeURIComponent(finalMessage);
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    setChatVisible(false);
  };

  const handleQuickAction = (actionType, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    let message = '';
    switch (actionType) {
      case 'quote':
        message = "Hello EPIC BLISS DESIGNS LTD, I would like to get a quote for branding/printing services. Could you please share details?";
        break;
      case 'emergency':
        message = "URGENT: I need immediate printing/branding services. Please contact me as soon as possible.";
        break;
      case 'question':
        message = "Hello, I need information about your design, print, and branding services.";
        break;
      default:
        message = "Hello EPIC BLISS DESIGNS LTD, I need information about your services.";
    }
    
    openWhatsApp(message);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      {/* Main content with NO padding - navbar is fixed so content starts at top */}
      <main className="flex-grow w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </main>

      {chatVisible && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setChatVisible(false);
            }
          }}
        >
          <div 
            ref={chatModalRef}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <FaWhatsapp className="text-white text-lg" />
                  </div>
                  <div>
                    <h3 className="font-bold">EPIC BLISS DESIGNS</h3>
                    <p className="text-sm text-purple-100">Design • Print • Branding</p>
                  </div>
                </div>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setChatVisible(false);
                  }}
                  className="text-white hover:text-purple-200 text-xl transition-colors p-1 rounded-full hover:bg-white/10"
                  aria-label="Close chat"
                >
                  <FaTimes />
                </button>
              </div>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 bg-purple-50">
              <div className="flex items-start gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">EB</span>
                </div>
                <div className="bg-white rounded-xl rounded-tl-none p-4 shadow-sm max-w-[80%]">
                  <p className="text-gray-800">
                    Hello! Welcome to EPIC BLISS DESIGNS. How can we help you with design, print, and branding today?
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-gray-500">Online now</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="text-sm text-gray-600 mb-2 font-medium">Quick Inquiries:</div>
                
                <button 
                  onClick={(e) => handleQuickAction('quote', e)}
                  className="w-full text-left p-4 bg-white rounded-xl border border-purple-100 hover:bg-purple-50 transition-all duration-200 hover:shadow-md flex items-start gap-3 group active:scale-95"
                >
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <span className="text-purple-600 text-xl">💰</span>
                  </div>
                  <div className="flex-grow">
                    <div className="font-semibold text-purple-700">Get Quote</div>
                    <div className="text-sm text-gray-600 mt-1">Request pricing for design/printing services</div>
                  </div>
                </button>
                
                <button 
                  onClick={(e) => handleQuickAction('emergency', e)}
                  className="w-full text-left p-4 bg-white rounded-xl border border-red-100 hover:bg-red-50 transition-all duration-200 hover:shadow-md flex items-start gap-3 group active:scale-95"
                >
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <span className="text-red-600 text-xl">🚀</span>
                  </div>
                  <div className="flex-grow">
                    <div className="font-semibold text-red-600">Urgent Service</div>
                    <div className="text-sm text-gray-600 mt-1">Need immediate printing/branding</div>
                  </div>
                </button>
                
                <button 
                  onClick={(e) => handleQuickAction('question', e)}
                  className="w-full text-left p-4 bg-white rounded-xl border border-green-100 hover:bg-green-50 transition-all duration-200 hover:shadow-md flex items-start gap-3 group active:scale-95"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <span className="text-green-600 text-xl">💬</span>
                  </div>
                  <div className="flex-grow">
                    <div className="font-semibold text-green-700">General Inquiry</div>
                    <div className="text-sm text-gray-600 mt-1">Questions about our services</div>
                  </div>
                </button>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                <div className="text-sm text-gray-700 mb-2 font-medium">Contact Info:</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-purple-600">📞</span>
                    <span className="text-sm">Phone: <span className="font-semibold">+254 725 024 084</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">💬</span>
                    <span className="text-sm">WhatsApp: <span className="font-semibold">+254 731 767 199</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-pink-600">✉️</span>
                    <span className="text-sm">Email: info@epic.co.ke</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-100 bg-white">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  openWhatsApp();
                }}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg active:scale-95"
              >
                <FaWhatsapp className="text-xl" />
                Chat on WhatsApp
              </button>
              <p className="text-center text-xs text-gray-500 mt-2">
                Average response time: 5-10 minutes
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-3">
        <button
          ref={whatsappButtonRef}
          onClick={handleWhatsAppClick}
          className="whatsapp-button bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 animate-bounce-slow hover:animate-none relative group"
          aria-label="Open WhatsApp chat"
        >
          <FaWhatsapp className="text-3xl" />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-white text-xs font-bold">!</span>
          </div>
          
          <div className="absolute -top-12 right-0 bg-gray-900 text-white text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Chat with us
            <div className="absolute -bottom-1 right-6 w-2 h-2 bg-gray-900 transform rotate-45"></div>
          </div>
        </button>
        
        <a
          href="tel:+254725024084"
          className="bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 animate-pulse-slow hover:animate-none relative group"
          aria-label="Call us"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
          </svg>
          
          <div className="absolute -top-12 right-0 bg-gray-900 text-white text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Call: +254 725 024 084
            <div className="absolute -bottom-1 right-6 w-2 h-2 bg-gray-900 transform rotate-45"></div>
          </div>
        </a>
      </div>

      <Footer />
    </div>
  );
};

export default App;