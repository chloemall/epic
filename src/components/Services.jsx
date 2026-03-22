import React from "react";
import { Link } from "react-router-dom";
import {
  Palette as PaletteIcon,
  Printer as PrinterIcon,
  Package as PackageIcon,
  Shield as ShieldIcon,
  Building as BuildingIcon,
  Users as UsersIcon,
  Award as AwardIcon,
  CheckCircle as CheckCircleIcon,
  ArrowRight as ArrowRightIcon,
  Calendar as CalendarIcon,
  Phone as PhoneIcon,
  Briefcase as BriefcaseIcon,
  FileText as FileTextIcon,
  Tag as TagIcon,
  Gift as GiftIcon
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: <PaletteIcon size={32} />,
      title: "Corporate Branding",
      description: "Complete corporate identity design and implementation services that create memorable brand experiences.",
      detailedDescription: "We develop comprehensive corporate branding solutions including logo design, brand guidelines, business cards, letterheads, and complete visual identity systems that reflect your company's values and mission.",
      features: [
        "Logo Design & Redesign",
        "Brand Guidelines Development",
        "Business Stationery Design",
        "Corporate Identity Packages",
        "Brand Strategy Consulting"
      ],
      color: "bg-[#FF000F]",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <PrinterIcon size={32} />,
      title: "Print Solutions",
      description: "High-quality printing services for all your business communication needs with precision and attention to detail.",
      detailedDescription: "Our state-of-the-art printing services deliver exceptional quality for brochures, flyers, business cards, banners, and all printed materials. We ensure color accuracy, premium paper quality, and timely delivery.",
      features: [
        "Brochures & Catalogs",
        "Business Cards & Letterheads",
        "Banners & Signage",
        "Packaging Printing",
        "Large Format Printing"
      ],
      color: "bg-[#FF000F]/90",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <PackageIcon size={32} />,
      title: "Office Equipment Supply",
      description: "Complete office setup solutions including furniture, computers, stationery, and security equipment.",
      detailedDescription: "As a registered government supplier, we provide comprehensive office equipment and supply chain management solutions. From office furniture to IT equipment and security systems, we handle all your office needs.",
      features: [
        "Office Furniture Supply",
        "Computer Hardware & Software",
        "General Office Stationery",
        "Security Equipment",
        "Printing Consumables"
      ],
      color: "bg-[#FF000F]/80",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <BuildingIcon size={32} />,
      title: "Event & Exhibition Branding",
      description: "Complete branding solutions for exhibitions, conferences, and corporate events.",
      detailedDescription: "Transform your events with our comprehensive exhibition branding services. We design and produce custom exhibition stands, conference materials, promotional items, and venue branding that leaves a lasting impression.",
      features: [
        "Exhibition Stand Design",
        "Conference Branding",
        "Promotional Materials",
        "Venue Branding",
        "Event Visibility Items"
      ],
      color: "bg-[#FF000F]/70",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const specializedServices = [
    {
      icon: <TagIcon size={24} />,
      title: "Promotional Products",
      description: "Custom branded merchandise and promotional items",
      color: "bg-[#FF000F]"
    },
    {
      icon: <FileTextIcon size={24} />,
      title: "Document Printing",
      description: "High-volume document printing and finishing",
      color: "bg-[#FF000F]/90"
    },
    {
      icon: <GiftIcon size={24} />,
      title: "Packaging Solutions",
      description: "Custom packaging design and production",
      color: "bg-[#FF000F]/80"
    },
    {
      icon: <BriefcaseIcon size={24} />,
      title: "Corporate Gifting",
      description: "Branded corporate gifts and holiday packages",
      color: "bg-[#FF000F]/70"
    }
  ];

  const benefits = [
    "Government registered supplier (Economic Stimulus Program)",
    "15+ years of industry experience",
    "Average 3-day turnaround time",
    "Quality assurance with monitored stock levels",
    "Trained professional staff",
    "Strategic Nairobi location for quick service",
    "Competitive pricing with value-added services"
  ];

  const clientExamples = [
    { client: "UNESCO", service: "STEM Girls visibility materials", icon: "🎓" },
    { client: "Informa Markets", service: "Event venue branding", icon: "🏢" },
    { client: "FIDA Kenya", service: "Visibility materials", icon: "⚖️" },
    { client: "Swiss Education", service: "Marketing design", icon: "🌍" },
    { client: "Satguru Travel", service: "Brand design", icon: "✈️" },
    { client: "ID4 Africa", service: "Conference branding", icon: "🌐" }
  ];

  return (
    <>
      {/* Global styles: Montserrat font & no text shadows */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        .services-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <div className="services-wrapper min-h-screen bg-gradient-to-b from-white to-[#FF000F]/5 pt-24">
        {/* Hero Section - Shiny Black Gradient */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-300 via-gray-800 to-black text-white py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1600&q=80')] opacity-10"></div>
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Our <span className="text-[#FF000F]/70">Services</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                Comprehensive design, print, and branding solutions for businesses and government
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 text-white rounded-xl font-semibold text-lg hover:from-[#FF000F]/80 hover:to-[#FF000F]/60 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  Get Quote
                  <CalendarIcon size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <a
                  href="tel:+254725024084"
                  className="px-8 py-4 bg-black/50 backdrop-blur-sm text-white rounded-xl font-semibold text-lg hover:bg-black/60 transition-all duration-300 border-2 border-white/30 flex items-center justify-center gap-2"
                >
                  <PhoneIcon size={20} />
                  Call for Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
              <div className="w-20 h-20 bg-[#FF000F] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <AwardIcon size={32} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                One-Stop Design & Printing Solutions
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                EPIC BLISS DESIGNS LTD offers comprehensive design, printing, and branding services for corporate and government clients. Registered under the Economic Stimulus Program, we provide reliable, high-quality solutions with an average lead time of 3 days for confirmed orders.
              </p>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-20 bg-gradient-to-b from-white to-[#FF000F]/5">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Core <span className="text-[#FF000F]">Services</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Comprehensive solutions for all your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mainServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-[#FF000F]/20 group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay div removed */}
                    <div className="absolute top-4 left-4">
                      <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <div className="text-white">{service.icon}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.detailedDescription}</p>
                    
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <CheckCircleIcon size={20} className="text-[#FF000F]" />
                        Key Features:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-[#FF000F] rounded-full"></div>
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-[#FF000F] font-semibold hover:text-[#FF000F]/80 transition-colors"
                    >
                      Request This Service
                      <ArrowRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialized Services */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Additional <span className="text-[#FF000F]">Services</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Specialized solutions for specific needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {specializedServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center animate-fade-in-up border border-[#FF000F]/20"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 ${service.color} rounded-xl flex items-center justify-center mx-auto mb-6 shadow-md`}>
                    <div className="text-white">{service.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-left">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Why Choose <span className="text-[#FF000F]">Our Services</span>
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircleIcon size={20} className="text-green-600 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">{benefit}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 bg-white rounded-xl p-6 shadow-lg border border-[#FF000F]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldIcon size={24} className="text-[#FF000F]" />
                    <h3 className="text-lg font-semibold text-gray-900">Value-Added Services</h3>
                  </div>
                  <p className="text-gray-600">
                    We provide safe removal and disposal of used computer consumables at no extra cost, mitigating health and environmental risks for our clients.
                  </p>
                </div>
              </div>
              
              <div className="relative animate-fade-in-right">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
                  alt="EPIC BLISS Services"
                  className="rounded-2xl shadow-lg border border-[#FF000F]/20"
                />
                <div className="absolute -bottom-6 -right-6 bg-[#FF000F] text-white p-8 rounded-2xl shadow-lg">
                  <CheckCircleIcon size={32} className="mb-4" />
                  <h3 className="text-xl font-bold mb-2">3 Days</h3>
                  <p className="text-sm">Average Lead Time</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Examples */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Client <span className="text-[#FF000F]">Success</span> Stories
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Trusted by leading organizations across sectors
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {clientExamples.map((client, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in-up border border-[#FF000F]/20"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{client.icon}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{client.client}</h3>
                      <p className="text-sm text-[#FF000F]">{client.service}</p>
                    </div>
                  </div>
                  <div className="h-1 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-full mb-4"></div>
                  <p className="text-sm text-gray-600">
                    Successfully delivered project with 100% client satisfaction and on-time delivery.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our <span className="text-[#FF000F]">Process</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                A streamlined approach to ensure quality and timely delivery
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  description: "Understanding your requirements and objectives",
                  icon: <UsersIcon size={24} />
                },
                {
                  step: "02",
                  title: "Design & Planning",
                  description: "Creating concepts and project planning",
                  icon: <PaletteIcon size={24} />
                },
                {
                  step: "03",
                  title: "Production",
                  description: "Quality production and implementation",
                  icon: <PrinterIcon size={24} />
                },
                {
                  step: "04",
                  title: "Delivery & Support",
                  description: "Timely delivery and ongoing support",
                  icon: <PackageIcon size={24} />
                }
              ].map((phase, index) => (
                <div
                  key={index}
                  className="relative text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-20 h-20 bg-[#FF000F] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 shadow-md">
                    {phase.step}
                  </div>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md border border-[#FF000F]/20">
                    <div className="text-[#FF000F]">{phase.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{phase.title}</h3>
                  <p className="text-gray-600">{phase.description}</p>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/50 -translate-x-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-3xl p-12 text-center text-white shadow-xl">
              <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
              <p className="text-xl mb-10 max-w-2xl mx-auto">
                Contact us for expert design, print, and branding solutions
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-[#FF000F] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Get Free Quote
                </Link>
                <a
                  href="tel:+254725024084"
                  className="px-8 py-4 bg-[#FF000F]/50 text-white rounded-xl font-semibold text-lg hover:bg-[#FF000F]/60 transition-all duration-300 border-2 border-white/30"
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

export default Services;