import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight as ArrowRightIcon,
  CheckCircle as CheckCircleIcon,
  Award as AwardIcon,
  Users as UsersIcon,
  Clock as ClockIcon,
  Star as StarIcon,
  Palette as PaletteIcon,
  Heart as HeartIcon,
  Activity as ActivityIcon,
  Shield as ShieldIcon,
  Target as TargetIcon,
  MapPin as MapPinIcon,
  Phone as PhoneIcon,
  Mail as MailIcon,
  Calendar as CalendarIcon,
  Building as BuildingIcon,
  Printer as PrinterIcon,
  Brush as BrushIcon,
  Package as PackageIcon
} from "lucide-react";

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [animated, setAnimated] = useState(false);
  const [sectionAnimations, setSectionAnimations] = useState({
    features: false,
    services: false,
    stats: false,
    testimonials: false
  });

  const logoUrl = "https://firebasestorage.googleapis.com/v0/b/jymu-dc0a5.firebasestorage.app/o/LOGO-01.png?alt=media&token=d9788325-ef20-4168-b4cc-ac3518f1b954";

  const portfolioImages = [
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80"
  ];

  const features = [
    {
      icon: <PaletteIcon size={24} />,
      title: "Creative Design",
      description: "Innovative design solutions that tell your brand story",
      color: "from-red-600 to-red-400",
      delay: "0ms"
    },
    {
      icon: <PrinterIcon size={24} />,
      title: "Quality Printing",
      description: "High-quality printing with precision and attention to detail",
      color: "from-red-700 to-red-500",
      delay: "100ms"
    },
    {
      icon: <BrushIcon size={24} />,
      title: "Strategic Branding",
      description: "Comprehensive branding that resonates with your audience",
      color: "from-red-800 to-red-600",
      delay: "200ms"
    },
    {
      icon: <PackageIcon size={24} />,
      title: "Supply Chain",
      description: "Reliable supply of office equipment and promotional materials",
      color: "from-red-900 to-red-700",
      delay: "300ms"
    }
  ];

  const services = [
    {
      icon: <BrushIcon size={32} />,
      title: "Corporate Branding",
      description: "Complete corporate identity design and implementation",
      features: ["Logo Design", "Business Cards", "Letterheads", "Brand Guidelines"],
      color: "from-red-600 to-red-500",
      image: portfolioImages[0],
      delay: "0ms"
    },
    {
      icon: <PrinterIcon size={32} />,
      title: "Print Solutions",
      description: "High-quality printing for all your business needs",
      features: ["Brochures", "Flyers", "Business Cards", "Banners"],
      color: "from-red-700 to-red-600",
      image: portfolioImages[1],
      delay: "100ms"
    },
    {
      icon: <PackageIcon size={32} />,
      title: "Office Supplies",
      description: "Comprehensive office equipment and stationery supply",
      features: ["Furniture", "Computers", "Stationery", "Security Equipment"],
      color: "from-red-800 to-red-700",
      image: portfolioImages[2],
      delay: "200ms"
    },
    {
      icon: <BuildingIcon size={32} />,
      title: "Event Branding",
      description: "Complete branding for exhibitions and corporate events",
      features: ["Exhibition Stands", "Conference Branding", "Promotional Materials", "Visibility Items"],
      color: "from-red-900 to-red-800",
      image: portfolioImages[3],
      delay: "300ms"
    }
  ];

  const stats = [
    { number: "15+", label: "Years Experience", icon: <AwardIcon size={24} />, delay: "0ms" },
    { number: "500+", label: "Happy Clients", icon: <UsersIcon size={24} />, delay: "100ms" },
    { number: "1000+", label: "Projects Completed", icon: <StarIcon size={24} />, delay: "200ms" },
    { number: "3 Days", label: "Average Lead Time", icon: <ClockIcon size={24} />, delay: "300ms" },
    { number: "24/7", label: "Client Support", icon: <ShieldIcon size={24} />, delay: "400ms" },
    { number: "100%", label: "Quality Assurance", icon: <CheckCircleIcon size={24} />, delay: "500ms" }
  ];

  const testimonials = [
    {
      name: "Cynthia Meru",
      company: "UNESCO Gigiri",
      content: "EPIC BLISS delivered exceptional visibility materials for our STEM Girls program. Their attention to detail and timely delivery was impressive.",
      rating: 5,
      delay: "0ms"
    },
    {
      name: "Peter Musyoki",
      company: "Global Exhibitions",
      content: "Professional event branding services with creative designs that perfectly captured our event's theme. Highly recommended!",
      rating: 5,
      delay: "100ms"
    },
    {
      name: "Baker Otieno",
      company: "Informa Markets",
      content: "Year after year, EPIC BLISS handles our major event branding with precision and creativity. A reliable partner indeed.",
      rating: 4,
      delay: "200ms"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % portfolioImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setAnimated(true);
    
    const handleScroll = () => {
      const sections = [
        { id: 'features', ref: document.getElementById('features-section') },
        { id: 'services', ref: document.getElementById('services-section') },
        { id: 'stats', ref: document.getElementById('stats-section') },
        { id: 'testimonials', ref: document.getElementById('testimonials-section') }
      ];

      sections.forEach(section => {
        if (section.ref) {
          const rect = section.ref.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
            setSectionAnimations(prev => ({
              ...prev,
              [section.id]: true
            }));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Global styles: Montserrat font & no text shadows */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        body, .home-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <div className="home-wrapper w-full min-h-screen overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-20">
          <div className="absolute inset-0 overflow-hidden">
            {portfolioImages.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
                  index === currentImageIndex 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-105'
                }`}
              >
                <img
                  src={img}
                  alt={`EPIC BLISS Designs ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Removed white overlay from each image */}
              </div>
            ))}
            {/* Dark black gradient overlay (applied globally above all images) */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
          </div>

          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-5xl mx-auto text-center">
              <div className={`transition-all duration-1000 delay-300 ${
                animated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                <div className="flex justify-center mb-8">
                  <img 
                    src={logoUrl} 
                    alt="EPIC BLISS DESIGNS Logo" 
                    className="h-40 w-auto object-contain animate-bounce-slow"
                  />
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-down">
                  EPIC <span className="bg-gradient-to-r from-red-400 to-red-300 bg-clip-text text-transparent animate-pulse-slow">BLISS</span> DESIGNS LTD
                </h1>
                <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <p className="text-2xl lg:text-3xl text-red-100 font-semibold mb-2">
                    Design • Print • Branding
                  </p>
                  <p className="text-xl lg:text-2xl text-red-300 font-bold animate-pulse">
                    Transforming Brands Since 2009
                  </p>
                </div>
                <p className="text-xl lg:text-2xl text-red-100 mb-10 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                  Your trusted partner for creative design, quality printing, and strategic branding solutions in Nairobi, Kenya
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-xl font-semibold text-lg hover:from-red-700 hover:to-red-600 transition-all duration-300 transform hover:-translate-y-1 shadow-2xl hover:shadow-3xl flex items-center justify-center gap-2 group animate-bounce-slow"
                  >
                    Request Quote
                    <ArrowRightIcon size={20} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                  <a
                    href="tel:+254725024084"
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 border-2 border-white/30 animate-pulse hover:animate-none"
                  >
                    Call: +254 725 024 084
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-scroll-indicator"></div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features-section" className="py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16 animate-fade-in-up">
              <div className="w-24 h-24 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-spin-slow">
                <PaletteIcon size={40} className="text-white" />
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Why Choose <span className="text-red-600">EPIC BLISS DESIGNS LTD</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Combining creative excellence with reliable service delivery
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-white to-red-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform ${
                    sectionAnimations.features 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  } border border-red-100 group hover:scale-105`}
                  style={{ transitionDelay: feature.delay }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 animate-float`}>
                    <div className="text-white">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services-section" className="py-20 bg-gradient-to-b from-red-50 to-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className={`text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-1000 ${
                sectionAnimations.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                Our <span className="text-red-600">Core</span> Services
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Comprehensive design, print, and branding solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 transform ${
                    sectionAnimations.services 
                      ? 'opacity-100 translate-y-0 scale-100' 
                      : 'opacity-0 translate-y-10 scale-95'
                  } border border-gray-100 group hover:-translate-y-2`}
                  style={{ transitionDelay: service.delay }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Removed gradient overlay div */}
                    <div className="absolute top-4 left-4 animate-bounce-slow">
                      <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <div className="text-white">{service.icon}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-medium animate-pulse-slow"
                          style={{ animationDelay: `${idx * 100}ms` }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors group-hover:gap-3"
                    >
                      Learn More
                      <ArrowRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section id="stats-section" className="py-20 bg-gradient-to-r from-red-900 via-red-800 to-red-700 text-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`text-center transition-all duration-700 ${
                    sectionAnimations.stats 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: stat.delay }}
                >
                  <div className="text-4xl lg:text-5xl font-bold mb-2 bg-gradient-to-r from-red-300 to-red-200 bg-clip-text text-transparent animate-count-up">
                    {stat.number}
                  </div>
                  <div className="flex items-center justify-center gap-2 text-red-200">
                    {stat.icon}
                    <span className="text-sm">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials-section" className="py-20 bg-gradient-to-r from-red-50 to-red-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Client <span className="text-red-600">Testimonials</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                What our clients say about our services
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform ${
                    sectionAnimations.testimonials 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  } hover:-translate-y-2 group`}
                  style={{ transitionDelay: testimonial.delay }}
                >
                  <div className="flex items-center gap-1 mb-4 animate-star-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} size={16} className="text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-6 group-hover:text-gray-900 transition-colors">"{testimonial.content}"</p>
                  <div className="border-t pt-4 group-hover:border-red-200 transition-colors">
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-red-600">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - with dark black gradient overlay */}
        <section className="py-20 relative overflow-hidden">
          {/* Dark black gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 animate-gradient-x"></div>
          <div className="absolute inset-0 bg-[url('https://firebasestorage.googleapis.com/v0/b/erps-cdea6.firebasestorage.app/o/WhatsApp%20Image%202026-02-26%20at%2012.55.57%20AM.jpeg?alt=media&token=89667007-efe3-4a5a-ad90-81a9587b50be')] opacity-10 bg-cover bg-center animate-zoom-slow"></div>
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
              sectionAnimations.testimonials 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-95'
            }`}>
              <div className="flex justify-center mb-8">
                <img 
                  src={logoUrl} 
                  alt="EPIC BLISS DESIGNS Logo" 
                  className="h-32 w-auto object-contain animate-pulse-slow"
                />
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-in-up shadow-none">
                Ready to Transform Your Brand?
              </h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Let's create something EPIC together. Contact us for a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white text-red-600 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl animate-pulse-slow hover:animate-none"
                >
                  Request Free Quote
                </Link>
                <a
                  href="tel:+254725024084"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
                >
                  Call: +254 725 024 084
                </a>
              </div>
              <p className="text-red-200 mt-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                Average lead time: 3 days • Nairobi-based • Government registered
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;