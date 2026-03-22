import React, { useState } from "react";
import {
  DollarSign as DollarSignIcon,
  Clock as ClockIcon,
  Users as UsersIcon,
  TrendingUp as TrendingUpIcon,
  Heart as HeartIcon,
  Award as AwardIcon,
  MapPin as MapPinIcon,
  Calendar as CalendarIcon,
  ArrowRight as ArrowRightIcon,
  CheckCircle as CheckCircleIcon,
  Bell as BellIcon,
  Mail as MailIcon,
  Target as TargetIcon,
  Palette as PaletteIcon,
  Printer as PrinterIcon
} from "lucide-react";

const Careers = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState([]);

  const upcomingRoles = [
    {
      id: 1,
      title: "Graphic Designer",
      department: "Design",
      type: "Full-time",
      location: "Nairobi",
      expected: "Q2 2024",
      description: "Creative designer for branding and visual identity projects.",
      requirements: [
        "Degree in Graphic Design or related field",
        "3+ years design experience",
        "Proficiency in Adobe Creative Suite",
        "Strong portfolio of design projects",
        "Understanding of branding principles"
      ],
      icon: <PaletteIcon size={20} />
    },
    {
      id: 2,
      title: "Print Production Manager",
      department: "Printing",
      type: "Full-time",
      location: "Nairobi",
      expected: "Q3 2024",
      description: "Manage print production processes and quality control.",
      requirements: [
        "Experience in print production",
        "Knowledge of printing technologies",
        "Quality control expertise",
        "Project management skills",
        "Team leadership experience"
      ],
      icon: <PrinterIcon size={20} />
    },
    {
      id: 3,
      title: "Sales Executive",
      department: "Sales",
      type: "Full-time",
      location: "Nairobi",
      expected: "Q2 2024",
      description: "Drive sales for design and printing services.",
      requirements: [
        "Sales experience in related industry",
        "Strong communication skills",
        "Client relationship management",
        "Knowledge of design/printing industry",
        "Target-driven approach"
      ],
      icon: <TargetIcon size={20} />
    }
  ];

  const benefits = [
    {
      icon: <DollarSignIcon size={24} />,
      title: "Competitive Salary",
      description: "Attractive compensation packages",
      color: "from-[#FF000F] to-[#FF000F]/80"
    },
    {
      icon: <ClockIcon size={24} />,
      title: "Flexible Hours",
      description: "Work-life balance with flexible options",
      color: "from-[#FF000F]/90 to-[#FF000F]/70"
    },
    {
      icon: <TrendingUpIcon size={24} />,
      title: "Career Growth",
      description: "Clear progression and promotion paths",
      color: "from-[#FF000F]/80 to-[#FF000F]/60"
    },
    {
      icon: <HeartIcon size={24} />,
      title: "Health Insurance",
      description: "Comprehensive medical coverage",
      color: "from-[#FF000F]/70 to-[#FF000F]/50"
    },
    {
      icon: <AwardIcon size={24} />,
      title: "Training",
      description: "Continuous learning opportunities",
      color: "from-[#FF000F]/60 to-[#FF000F]/40"
    },
    {
      icon: <UsersIcon size={24} />,
      title: "Team Culture",
      description: "Collaborative work environment",
      color: "from-[#FF000F]/50 to-[#FF000F]/30"
    }
  ];

  const departmentInterests = [
    "Graphic Design",
    "Print Production",
    "Sales & Marketing",
    "Client Services",
    "Project Management",
    "Office Administration",
    "Supply Chain",
    "Quality Control"
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribed with:", { email, interests: selectedInterest });
      setSubscribed(true);
      setEmail("");
      setSelectedInterest([]);
      
      setTimeout(() => {
        setSubscribed(false);
      }, 5000);
    }
  };

  const toggleInterest = (interest) => {
    setSelectedInterest(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        .careers-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <div className="careers-wrapper min-h-screen bg-gradient-to-b from-white to-[#FF000F]/5 pt-24">
        {/* Hero Section - Shiny Black Gradient */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-300 via-gray-800 to-black text-white py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')] opacity-20"></div>
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-down">
                Join Our <span className="text-[#FF000F]/70">Creative</span> Team
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto animate-fade-in-up">
                While we currently don't have open positions, exciting opportunities are coming soon!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
                  <BellIcon size={20} className="inline mr-2" />
                  <span className="font-semibold">New Positions Opening Soon</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* No Openings Message */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
              <div className="bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10 rounded-3xl p-12 mb-12">
                <div className="w-24 h-24 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CalendarIcon size={40} className="text-white" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  No Current Openings
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  We're currently not hiring, but we're always looking for talented individuals to join our creative team in the future. Check back soon or subscribe to our notifications to be the first to know about new opportunities.
                </p>
                <div className="flex items-center justify-center gap-2 text-lg text-gray-700">
                  <CheckCircleIcon size={20} className="text-green-500" />
                  <span>We're growing and will have new positions soon</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Opportunities */}
        <section className="py-20 bg-gradient-to-b from-white to-[#FF000F]/5">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Upcoming <span className="text-[#FF000F]">Roles</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Roles we plan to open in the coming months
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {upcomingRoles.map((role, index) => (
                <div
                  key={role.id}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-dashed border-[#FF000F]/20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#FF000F]/10 to-[#FF000F]/10 rounded-xl flex items-center justify-center">
                      <div className="text-[#FF000F]">{role.icon}</div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{role.title}</h3>
                      <p className="text-[#FF000F] text-sm font-semibold">{role.department}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPinIcon size={16} />
                        <span>{role.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <CalendarIcon size={16} />
                        <span className="font-semibold text-[#FF000F]">{role.expected}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{role.description}</p>
                  </div>
                  
                  <div className="bg-[#FF000F]/5 rounded-xl p-4 mb-6">
                    <h4 className="font-semibold text-gray-700 mb-2">Key Requirements:</h4>
                    <ul className="space-y-2">
                      {role.requirements.slice(0, 3).map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <ArrowRightIcon size={14} className="text-[#FF000F] mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-center">
                    <span className="inline-block px-4 py-2 bg-[#FF000F]/10 text-[#FF000F] rounded-full text-sm font-semibold">
                      Opening Soon
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Work at <span className="text-[#FF000F]">EPIC BLISS?</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                We're building a culture of creativity, collaboration, and growth
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6`}>
                    <div className="text-white">{benefit.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Get Notified */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-3xl p-12 text-white">
                {subscribed ? (
                  <div className="text-center animate-fade-in-up">
                    <CheckCircleIcon size={64} className="mx-auto mb-6 text-green-300" />
                    <h2 className="text-4xl font-bold mb-6">
                      You're On The List! 🎉
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                      Thank you for subscribing! We'll notify you as soon as new positions become available.
                    </p>
                    <p className="text-[#FF000F]/20">
                      Keep an eye on your inbox for updates from EPIC BLISS DESIGNS.
                    </p>
                  </div>
                ) : (
                  <div className="animate-fade-in-up">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <BellIcon size={24} />
                      </div>
                      <div>
                        <h2 className="text-4xl font-bold">Get Notified First</h2>
                        <p className="text-[#FF000F]/20">Be the first to know about new career opportunities</p>
                      </div>
                    </div>
                    
                    <form onSubmit={handleSubscribe} className="space-y-8">
                      <div>
                        <label className="block text-sm font-medium mb-4">
                          Email Address *
                        </label>
                        <div className="relative">
                          <MailIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-4">
                          Areas of Interest (Optional)
                        </label>
                        <div className="flex flex-wrap gap-3">
                          {departmentInterests.map((interest) => (
                            <button
                              type="button"
                              key={interest}
                              onClick={() => toggleInterest(interest)}
                              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                                selectedInterest.includes(interest)
                                  ? 'bg-white text-[#FF000F]'
                                  : 'bg-white/10 text-white hover:bg-white/20'
                              }`}
                            >
                              {interest}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <button
                        type="submit"
                        className="w-full py-4 bg-white text-[#FF000F] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                      >
                        Notify Me About Future Openings
                      </button>
                      
                      <p className="text-center text-sm text-white/70">
                        We respect your privacy. Unsubscribe at any time.
                      </p>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Our Culture */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our <span className="text-[#FF000F]">Culture</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                What makes EPIC BLISS a great place to work
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center animate-fade-in-up">
                <div className="w-20 h-20 bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UsersIcon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Creative Environment</h3>
                <p className="text-gray-600">Inspiring workspace that fuels creativity</p>
              </div>
              <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="w-20 h-20 bg-gradient-to-r from-[#FF000F]/80 to-[#FF000F]/60 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AwardIcon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Professional Growth</h3>
                <p className="text-gray-600">Opportunities for skill development</p>
              </div>
              <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="w-20 h-20 bg-gradient-to-r from-[#FF000F]/60 to-[#FF000F]/40 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HeartIcon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Work-Life Balance</h3>
                <p className="text-gray-600">Flexible schedules for optimal balance</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Careers;