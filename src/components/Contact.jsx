import React, { useState } from "react";
import {
  Phone as PhoneIcon,
  Mail as MailIcon,
  MapPin as MapPinIcon,
  Clock as ClockIcon,
  Calendar as CalendarIcon,
  User as UserIcon,
  MessageCircle as MessageCircleIcon,
  Building as BuildingIcon,
  Send as SendIcon
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const contactInfo = [
    {
      icon: <PhoneIcon size={24} />,
      title: "Phone Numbers",
      details: ["+254 725 024 084", "+254 731 767 199"],
      color: "bg-[#FF000F]"
    },
    {
      icon: <MailIcon size={24} />,
      title: "Email Addresses",
      details: ["epicblissdesignsltd@gmail.com", "info@epic.co.ke"],
      color: "bg-[#FF000F]/90"
    },
    {
      icon: <ClockIcon size={24} />,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 5:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
      color: "bg-[#FF000F]/80"
    },
    {
      icon: <MapPinIcon size={24} />,
      title: "Location",
      details: ["Ground Floor, Lords Dagia House", "Off Kirinyaga Road, Nairobi"],
      color: "bg-[#FF000F]/70"
    }
  ];

  const services = [
    "Corporate Branding",
    "Print Solutions",
    "Office Equipment Supply",
    "Event Branding",
    "Promotional Products",
    "Other"
  ];

  const sendToWhatsApp = (data) => {
    const phoneNumber = "254731767199";
    const message = `*New Inquiry - EPIC BLISS DESIGNS*\n\n` +
                   `*Name:* ${data.name}\n` +
                   `*Company:* ${data.company}\n` +
                   `*Email:* ${data.email}\n` +
                   `*Phone:* ${data.phone}\n` +
                   `*Service Required:* ${data.service}\n` +
                   `*Message:*\n${data.message}\n\n` +
                   `---\n` +
                   `*Submitted via:* EPIC BLISS Website\n` +
                   `*Date:* ${new Date().toLocaleDateString()}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    setWhatsappUrl(whatsappLink);
    window.open(whatsappLink, '_blank');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.service) {
      alert("Please fill in required fields (Name, Phone, and Service)");
      return;
    }

    sendToWhatsApp(formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: ""
      });
      setSubmitted(false);
    }, 5000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const directWhatsAppClick = (service = "") => {
    const phoneNumber = "254731767199";
    const defaultMessage = `Hello EPIC BLISS DESIGNS,\n\nI would like to inquire about ${service || 'your design and printing services'}.\n\nPlease contact me with more information.\n\nThank you.`;
    const encodedMessage = encodeURIComponent(defaultMessage);
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappLink, '_blank');
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        .contact-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <div className="contact-wrapper min-h-screen bg-gradient-to-b from-white to-[#FF000F]/5 pt-24">
        {/* Hero Section - Shiny Black Gradient */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-300 via-gray-800 to-black text-white py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1600&q=80')] opacity-10"></div>
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Get in <span className="text-[#FF000F]/70">Touch</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                Contact EPIC BLISS DESIGNS for your design, print, and branding needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => directWhatsAppClick()}
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg"
                >
                  <div className="relative">
                    <MessageCircleIcon size={20} className="text-white" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-300 rounded-full"></div>
                  </div>
                  WhatsApp Inquiry
                </button>
                <a
                  href="tel:+254725024084"
                  className="px-6 py-3 bg-black/50 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-black/60 transition-all duration-300 border border-white/30"
                >
                  Call: +254 725 024 084
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center animate-fade-in-up border border-[#FF000F]/20"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 ${info.color} rounded-xl flex items-center justify-center mx-auto mb-6 shadow-md`}>
                    <div className="text-white">{info.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-[#FF000F]/20">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#FF000F] rounded-xl flex items-center justify-center shadow-md">
                      <SendIcon size={24} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">Send Inquiry</h2>
                      <p className="text-gray-600">Fill the form below and we'll contact you</p>
                    </div>
                  </div>

                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                        <MessageCircleIcon size={32} className="text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Inquiry Sent! 🎉
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Your inquiry has been sent via WhatsApp. We will contact you shortly.
                      </p>
                      <p className="text-sm text-gray-500">
                        If WhatsApp didn't open automatically, click below:
                      </p>
                      {whatsappUrl && (
                        <button
                          onClick={() => window.open(whatsappUrl, '_blank')}
                          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
                        >
                          Open WhatsApp
                        </button>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <div className="relative">
                          <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF000F] focus:ring-2 focus:ring-[#FF000F]/20 transition-all"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF000F] focus:ring-2 focus:ring-[#FF000F]/20 transition-all"
                              placeholder="+254 725 024 084"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company/Organization
                          </label>
                          <div className="relative">
                            <BuildingIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF000F] focus:ring-2 focus:ring-[#FF000F]/20 transition-all"
                              placeholder="Your Company"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <MailIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF000F] focus:ring-2 focus:ring-[#FF000F]/20 transition-all"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Service Required *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF000F] focus:ring-2 focus:ring-[#FF000F]/20 transition-all"
                        >
                          <option value="">Select service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Details / Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows="4"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#FF000F] focus:ring-2 focus:ring-[#FF000F]/20 transition-all"
                          placeholder="Tell us about your project requirements..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                      >
                        <div className="relative">
                          <MessageCircleIcon size={20} className="text-white" />
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-300 rounded-full"></div>
                        </div>
                        Send via WhatsApp
                      </button>

                      <p className="text-center text-sm text-gray-500">
                        After submitting, WhatsApp will open to send your inquiry.
                      </p>
                    </form>
                  )}
                </div>
              </div>

              {/* Contact Info & Map */}
              <div className="space-y-8">
                {/* Quick Contact */}
                <div className="bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-2xl p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
                  <div className="space-y-4">
                    <a
                      href="tel:+254725024084"
                      className="flex items-center gap-3 hover:text-[#FF000F]/20 transition-colors"
                    >
                      <PhoneIcon size={20} />
                      <div>
                        <p className="font-medium">Main Contact</p>
                        <p>+254 725 024 084</p>
                      </div>
                    </a>
                   
                    <button
                      onClick={() => directWhatsAppClick()}
                      className="flex items-center gap-3 hover:text-[#FF000F]/20 transition-colors w-full text-left"
                    >
                      <div className="relative">
                        <MessageCircleIcon size={20} className="text-white" />
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-300 rounded-full"></div>
                      </div>
                      <div>
                        <p className="font-medium">WhatsApp</p>
                        <p>+254 731 767 199</p>
                      </div>
                    </button>
                    <a
                      href="mailto:info@epic.co.ke"
                      className="flex items-center gap-3 hover:text-[#FF000F]/20 transition-colors"
                    >
                      <MailIcon size={20} />
                      <div>
                        <p className="font-medium">Email</p>
                        <p>info@epic.co.ke</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#FF000F]/20">
                  <div className="bg-[#FF000F] p-6 text-white">
                    <h3 className="text-xl font-bold">Our Location</h3>
                    <p className="text-[#FF000F]/20">Strategic location in Nairobi's printing hub</p>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPinIcon size={20} className="text-[#FF000F] mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Address</h4>
                          <p className="text-gray-600">Ground Floor, Lords Dagia House</p>
                          <p className="text-gray-600">Off Kirinyaga Road (Kweria Road)</p>
                          <p className="text-gray-600">Nairobi, Kenya</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MailIcon size={20} className="text-[#FF000F] mt-1" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Postal Address</h4>
                          <p className="text-gray-600">P.O. Box 53920 – 00200</p>
                          <p className="text-gray-600">Nairobi, Kenya</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Map Placeholder */}
                    <div className="mt-6 bg-[#FF000F]/5 rounded-lg h-48 flex items-center justify-center border border-[#FF000F]/20">
                      <div className="text-center">
                        <MapPinIcon size={32} className="text-[#FF000F] mx-auto mb-2" />
                        <p className="text-gray-700 font-medium">Nairobi, Kenya</p>
                        <p className="text-sm text-gray-600">Kirinyaga Road Area</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-[#FF000F]/20">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Business Hours</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-[#FF000F]/20">
                      <span className="text-gray-700">Monday - Friday</span>
                      <span className="font-semibold text-[#FF000F]">8:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-[#FF000F]/20">
                      <span className="text-gray-700">Saturday</span>
                      <span className="font-semibold text-[#FF000F]">9:00 AM - 1:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Sunday</span>
                      <span className="font-semibold text-gray-400">Closed</span>
                    </div>
                  </div>
                  <div className="mt-6 bg-[#FF000F]/5 rounded-lg p-4 border border-[#FF000F]/20">
                    <p className="text-sm text-gray-600">
                      <ClockIcon size={16} className="inline mr-2 text-[#FF000F]" />
                      Average lead time for confirmed orders: <span className="font-semibold text-[#FF000F]">3 days</span>
                    </p>
                  </div>
                </div>

                {/* Direct WhatsApp CTA */}
                <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageCircleIcon size={32} className="text-white" />
                    <div>
                      <h3 className="text-2xl font-bold">Direct WhatsApp</h3>
                      <p>Quick response for urgent inquiries</p>
                    </div>
                  </div>
                  <button
                    onClick={() => directWhatsAppClick()}
                    className="w-full py-4 bg-white text-green-600 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-md"
                  >
                    <div className="relative">
                      <MessageCircleIcon size={20} className="text-green-600" />
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-300 rounded-full"></div>
                    </div>
                    Chat Now: +254 731 767 199
                  </button>
                  <p className="text-center text-green-100 text-sm mt-4">
                    Response time: 5-10 minutes during business hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF000F] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <BuildingIcon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Government Registered</h3>
                <p className="text-gray-600">Registered under the Economic Stimulus Program for government business</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF000F]/90 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <ClockIcon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Quick Turnaround</h3>
                <p className="text-gray-600">Average 3-day lead time for confirmed orders</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FF000F]/80 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <CalendarIcon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Established 2009</h3>
                <p className="text-gray-600">15+ years of experience in design and printing</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;