import React from "react";
import { Link } from "react-router-dom";
import {
  Award as AwardIcon,
  Users as UsersIcon,
  Clock as ClockIcon,
  Target as TargetIcon,
  MapPin as MapPinIcon,
  Mail as MailIcon,
  Phone as PhoneIcon,
  Calendar as CalendarIcon,
  ArrowRight as ArrowRightIcon,
  Shield as ShieldIcon,
  Star as StarIcon,
  Activity as ActivityIcon,
  Building as BuildingIcon,
  Palette as PaletteIcon,
  Printer as PrinterIcon,
  Globe as GlobeIcon,
  Heart as HeartIcon,
  CheckCircle as CheckCircleIcon
} from "lucide-react";

const About = () => {
  const logoUrl = "https://firebasestorage.googleapis.com/v0/b/jymu-dc0a5.firebasestorage.app/o/LOGO-01.png?alt=media&token=d9788325-ef20-4168-b4cc-ac3518f1b954";

  const portfolioImages = [
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
  ];

  const coreValues = [
    {
      icon: <PaletteIcon size={24} />,
      title: "Innovation & Creativity",
      description: "Pushing creative boundaries in design",
      color: "from-[#FF000F] to-[#FF000F]/80"
    },
    {
      icon: <StarIcon size={24} />,
      title: "Client-Centric Excellence",
      description: "Exceeding client expectations",
      color: "from-[#FF000F]/90 to-[#FF000F]/70"
    },
    {
      icon: <ShieldIcon size={24} />,
      title: "Quality & Precision",
      description: "Uncompromising quality standards",
      color: "from-[#FF000F]/80 to-[#FF000F]/60"
    },
    {
      icon: <GlobeIcon size={24} />,
      title: "Sustainability",
      description: "Eco-friendly practices",
      color: "from-[#FF000F]/70 to-[#FF000F]/50"
    }
  ];

  const keyAreas = [
    { 
      title: "Office Stationery & Furniture", 
      description: "Complete office setup solutions",
      icon: <BuildingIcon size={20} />
    },
    { 
      title: "Computer Hardware & Software", 
      description: "IT equipment and solutions",
      icon: <ActivityIcon size={20} />
    },
    { 
      title: "Printing Works & Consumables", 
      description: "Quality printing services",
      icon: <PrinterIcon size={20} />
    },
    { 
      title: "Security Equipment", 
      description: "Office security solutions",
      icon: <ShieldIcon size={20} />
    },
    { 
      title: "Branded Promotional Materials", 
      description: "Custom promotional items",
      icon: <TargetIcon size={20} />
    },
    { 
      title: "Trade Exhibition Branding", 
      description: "Event and exhibition solutions",
      icon: <GlobeIcon size={20} />
    }
  ];

  const clientProjects = [
    {
      client: "UNESCO – Gigiri",
      project: "S.T.E.M Girls in Technology",
      scope: "Production of visibility materials (banners, bubble placards, branded T-shirts, branded mugs)",
      duration: "Feb 2023 – Ongoing",
      contact: "Cynthia Meru – Visibility Manager",
      phone: "0702 562 360"
    },
    {
      client: "Global Exhibitions Incorporated Ltd",
      project: "ID4 Africa Event 2023",
      scope: "Event venue branding and production of delegate booklets",
      duration: "May 10–15, 2023",
      contact: "Peter Musyoki",
      phone: "Contact via company"
    },
    {
      client: "Informa Markets",
      project: "Africa Energy Forum",
      scope: "Branding of event venues and production of materials",
      duration: "Yearly projects",
      contact: "Baker Otieno – Project Coordinator",
      phone: "0718 048 680"
    }
  ];

  const companyInfo = {
    name: "EPIC BLISS DESIGNS LTD",
    brand: "EPIC BLISS / EPIC BRANDS",
    year: "2009",
    address: "Ground Floor, Lords Dagia House, Off Kirinyaga Road, Nairobi, Kenya",
    postal: "P.O. Box 53920 – 00200, Nairobi, Kenya",
    phones: ["+254 725 024 084", "+254 731 767 199"],
    emails: ["epicblissdesignsltd@gmail.com", "info@epic.co.ke"],
    motto: "Innovate • Design • Transform"
  };

  return (
    <>
      {/* Global styles: Montserrat font & no text shadows */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        .about-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <div className="about-wrapper min-h-screen bg-gradient-to-b from-white to-[#FF000F]/5">
        {/* Hero Section - with dark black gradient overlay */}
        <div className="relative overflow-hidden bg-gradient-to-r from-black/80 via-black/60 to-black/50 text-white py-20 pt-20">
          {/* Background logo pattern */}
          <div className="absolute inset-0 bg-[url('https://firebasestorage.googleapis.com/v0/b/jymu-dc0a5.firebasestorage.app/o/LOGO-01.png?alt=media&token=d9788325-ef20-4168-b4cc-ac3518f1b954')] opacity-10 bg-contain bg-center bg-no-repeat"></div>
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-8">
                <img 
                  src={logoUrl} 
                  alt="EPIC BLISS DESIGNS Logo" 
                  className="h-32 w-auto object-contain"
                />
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-down">
                EPIC <span className="text-[#FF000F]/70">BLISS</span> DESIGNS LTD
              </h1>
              <div className="mb-8 animate-fade-in-up">
                <p className="text-xl lg:text-2xl text-[#FF000F]/20 font-semibold mb-2">
                  Design • Print • Branding Solutions
                </p>
                <p className="text-xl lg:text-2xl text-[#FF000F]/70 font-bold">
                  Transforming Brands Since 2009
                </p>
              </div>
              <p className="text-lg text-[#FF000F]/20 mb-8 max-w-3xl mx-auto animate-fade-in-up">
                Registered under the Economic Stimulus Program • Your one-stop shop for corporate and government design solutions
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 text-white rounded-xl font-semibold text-lg hover:from-[#FF000F]/80 hover:to-[#FF000F]/60 transition-all duration-300 transform hover:-translate-y-1 shadow-2xl hover:shadow-3xl flex items-center justify-center gap-2 group"
                >
                  Request Quote
                  <ArrowRightIcon size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <a
                  href="tel:+254725024084"
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 border-2 border-white/30"
                >
                  Call: +254 725 024 084
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <section className="py-12">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-white rounded-xl shadow-lg animate-fade-in-up">
                <div className="text-3xl font-bold text-[#FF000F] mb-2">15+</div>
                <div className="text-gray-700 font-medium">Years Experience</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="text-3xl font-bold text-[#FF000F] mb-2">500+</div>
                <div className="text-gray-700 font-medium">Happy Clients</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-3xl font-bold text-[#FF000F] mb-2">3 Days</div>
                <div className="text-gray-700 font-medium">Average Lead Time</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="text-3xl font-bold text-[#FF000F] mb-2">1000+</div>
                <div className="text-gray-700 font-medium">Projects Completed</div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Profile */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-fade-in-left">
                  About EPIC BLISS DESIGNS LTD
                </h2>
                <div className="mb-6 animate-fade-in-left" style={{ animationDelay: '0.1s' }}>
                  <p className="text-lg font-semibold text-[#FF000F] mb-2">
                    EPIC BLISS / EPIC BRANDS
                  </p>
                  <p className="text-lg font-bold text-gray-800">
                    Registered in 2009 • Economic Stimulus Program
                  </p>
                </div>
                <div className="space-y-4 text-gray-600 animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
                  <p>
                    EPIC BLISS DESIGNS LTD was registered in 2009 to trade in Government stores and supply chain management. The company is registered under the Economic Stimulus Program to leverage government business stimulation initiatives.
                  </p>
                  <p>
                    We specialize in office branding, supply of office equipment and machines, printing works, printing consumables, and production of branded promotional materials. Our strategic location in Nairobi's printing hub enables prompt and efficient servicing of orders.
                  </p>
                  <p>
                    The company positions itself as a one-stop shop for corporate and government offices by offering procurement, branding, printing, and supply solutions. We focus on adding a personal touch to service delivery to ensure complete customer satisfaction.
                  </p>
                </div>
              </div>
              <div className="relative animate-fade-in-right">
                <img
                  src={portfolioImages[0]}
                  alt="EPIC BLISS Designs Office"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 text-white p-8 rounded-2xl shadow-2xl animate-bounce-slow">
                  <AwardIcon size={32} className="mb-4" />
                  <h3 className="text-xl font-bold mb-2">Since 2009</h3>
                  <p className="text-sm">Trusted Partner</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Gallery */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our <span className="text-[#FF000F]">Portfolio</span> Showcase
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                A glimpse of our creative work and projects
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {portfolioImages.map((photo, index) => (
                <div
                  key={index}
                  className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={photo}
                      alt={`EPIC BLISS Project ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Areas of Operation */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Key <span className="text-[#FF000F]">Areas</span> of Operation
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Comprehensive solutions for all your business needs
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {keyAreas.map((area, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#FF000F] to-[#FF000F]/80 rounded-xl flex items-center justify-center">
                      <div className="text-white">{area.icon}</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-[#FF000F]">{area.title}</div>
                      <div className="text-gray-600 text-sm">{area.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our <span className="text-[#FF000F]">Core</span> Values
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6`}>
                    <div className="text-white">{value.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="animate-fade-in-left">
                <div className="w-16 h-16 bg-gradient-to-r from-[#FF000F] to-[#FF000F] rounded-xl flex items-center justify-center mb-6">
                  <TargetIcon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 mb-4">
                  To envision a future where every brand's story is told with unparalleled creativity, precision, and impact, becoming pioneers and catalysts for transformative visual identities that resonate globally.
                </p>
              </div>
              
              <div className="animate-fade-in-right">
                <div className="w-16 h-16 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-xl flex items-center justify-center mb-6">
                  <HeartIcon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 mb-4">
                  To empower businesses and organizations by elevating their brand presence through cutting-edge printing and strategic branding solutions, delivering exceptional value, fostering creativity, and leaving an enduring imprint on the visual landscape.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Client Projects */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Recent <span className="text-[#FF000F]">Client</span> Projects
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Successful collaborations with leading organizations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clientProjects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.client}</h3>
                    <p className="text-[#FF000F] font-semibold">{project.project}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-gray-700">Scope:</p>
                      <p className="text-gray-600 text-sm">{project.scope}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-700">Duration:</p>
                        <p className="text-gray-600">{project.duration}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium text-gray-700">Contact:</p>
                      <p className="text-gray-600">{project.contact}</p>
                      <p className="text-sm text-[#FF000F]">{project.phone}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Information */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-left">
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-gray-900 mb-2">
                    {companyInfo.name}
                  </h2>
                  <p className="text-[#FF000F] font-semibold">{companyInfo.brand}</p>
                  <p className="text-gray-600">Established: {companyInfo.year}</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPinIcon size={24} className="text-[#FF000F] mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Location</h3>
                      <p className="text-gray-600">{companyInfo.address}</p>
                      <p className="text-sm text-gray-500">{companyInfo.postal}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <PhoneIcon size={24} className="text-[#FF000F] mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Contact Numbers</h3>
                      {companyInfo.phones.map((phone, idx) => (
                        <p key={idx} className="text-gray-600">{phone}</p>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <MailIcon size={24} className="text-[#FF000F] mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Email Addresses</h3>
                      {companyInfo.emails.map((email, idx) => (
                        <p key={idx} className="text-gray-600">{email}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <TargetIcon size={24} className="text-[#FF000F] mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Our Motto</h3>
                      <p className="text-xl font-bold text-[#FF000F]/80">{companyInfo.motto}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative animate-fade-in-right">
                <img
                  src={portfolioImages[1]}
                  alt="EPIC BLISS Designs Office Location"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 text-white p-6 rounded-2xl shadow-2xl animate-pulse-slow">
                  <div className="text-3xl font-bold mb-1">EPIC</div>
                  <p className="text-sm">Design • Print • Branding</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Advantage - Shiny Black Gradient */}
        <section className="py-20 bg-gradient-to-br from-gray-400 via-gray-800 to-black text-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <HeartIcon size={48} className="mx-auto mb-6 text-gray-300" />
              <h2 className="text-4xl font-bold mb-6">
                Why Choose EPIC BLISS DESIGNS LTD?
              </h2>
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="text-left space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon size={20} className="text-green-400 mt-1" />
                    <div>
                      <p className="font-semibold">Government Registered</p>
                      <p className="text-gray-300 text-sm">Economic Stimulus Program registered</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon size={20} className="text-yellow-400 mt-1" />
                    <div>
                      <p className="font-semibold">Quick Turnaround</p>
                      <p className="text-gray-300 text-sm">Average 3-day lead time for confirmed orders</p>
                    </div>
                  </div>
                </div>
                <div className="text-left space-y-4">
                  <div className="flex items-start gap-3">
                    <ShieldIcon size={20} className="text-blue-400 mt-1" />
                    <div>
                      <p className="font-semibold">Quality Assurance</p>
                      <p className="text-gray-300 text-sm">Electronically monitored stock levels</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <UsersIcon size={20} className="text-purple-400 mt-1" />
                    <div>
                      <p className="font-semibold">Trained Staff</p>
                      <p className="text-gray-300 text-sm">Continuous training for high industry standards</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA - Brand Color */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-3xl p-12 text-center text-white">
              <div className="flex justify-center mb-8">
                <img 
                  src={logoUrl} 
                  alt="EPIC BLISS DESIGNS Logo" 
                  className="h-24 w-auto object-contain"
                />
              </div>
              <h2 className="text-4xl font-bold mb-6">Partner With Us</h2>
              <p className="text-xl mb-10 max-w-2xl mx-auto">
                Let's create something EPIC together. Contact us for your design, print, and branding needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-[#FF000F] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  Request Quote
                </Link>
                <a
                  href="tel:+254725024084"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300"
                >
                  Call: +254 725 024 084
                </a>
              </div>
              <p className="mt-8 text-[#FF000F]/20">
                WhatsApp: +254 731 767 199 • Email: info@epic.co.ke
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;