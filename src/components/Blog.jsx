import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  User as UserIcon,
  Clock as ClockIcon,
  Tag as TagIcon,
  ArrowRight as ArrowRightIcon,
  Search as SearchIcon,
  MessageCircle as MessageIcon,
  Palette as PaletteIcon,
  Printer as PrinterIcon,
  Building as BuildingIcon,
  Target as TargetIcon,
  Award as AwardIcon,
  FileText as FileTextIcon,
  TrendingUp as TrendingUpIcon,
  Lightbulb as LightbulbIcon
} from "lucide-react";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const blogPosts = [
    {
      id: 1,
      title: "The Power of Corporate Branding in 2024",
      excerpt: "Discover how effective corporate branding can transform your business identity and market presence in today's competitive landscape.",
      author: "EPIC BLISS Team",
      date: "Mar 15, 2024",
      readTime: "5 min read",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80",
      featured: true
    },
    {
      id: 2,
      title: "Sustainable Printing Solutions",
      excerpt: "Learn about eco-friendly printing practices and how businesses can reduce their environmental impact while maintaining quality.",
      author: "EPIC BLISS Team",
      date: "Mar 10, 2024",
      readTime: "7 min read",
      category: "Printing",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Event Branding Success Stories",
      excerpt: "Case studies of successful exhibition and event branding projects that made a lasting impact.",
      author: "EPIC BLISS Team",
      date: "Mar 5, 2024",
      readTime: "6 min read",
      category: "Events",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Office Equipment Trends 2024",
      excerpt: "Latest trends in office furniture and equipment that enhance productivity and workplace aesthetics.",
      author: "EPIC BLISS Team",
      date: "Feb 28, 2024",
      readTime: "8 min read",
      category: "Office Solutions",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "Government Supply Chain Management",
      excerpt: "Understanding the Economic Stimulus Program and opportunities for registered suppliers.",
      author: "EPIC BLISS Team",
      date: "Feb 20, 2024",
      readTime: "9 min read",
      category: "Government",
      image: "https://images.unsplash.com/photo-1551836026-d5c2e0c49b61?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "Promotional Products That Convert",
      excerpt: "How to choose effective promotional items that leave a lasting impression on your clients.",
      author: "EPIC BLISS Team",
      date: "Feb 15, 2024",
      readTime: "6 min read",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      title: "Design Trends for 2024",
      excerpt: "Stay ahead with the latest design trends that are shaping the visual landscape this year.",
      author: "EPIC BLISS Team",
      date: "Feb 10, 2024",
      readTime: "7 min read",
      category: "Design",
      image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      title: "Digital vs Print Marketing",
      excerpt: "Finding the right balance between digital and print marketing for optimal business results.",
      author: "EPIC BLISS Team",
      date: "Feb 5, 2024",
      readTime: "5 min read",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 9,
      title: "Client Success: UNESCO Project",
      excerpt: "Behind the scenes of our successful collaboration with UNESCO for STEM Girls visibility.",
      author: "EPIC BLISS Team",
      date: "Jan 28, 2024",
      readTime: "6 min read",
      category: "Case Studies",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 10,
      title: "Quick Turnaround Printing",
      excerpt: "How we achieve 3-day average lead times without compromising on quality.",
      author: "EPIC BLISS Team",
      date: "Jan 20, 2024",
      readTime: "5 min read",
      category: "Printing",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const categories = [
    { id: "all", name: "All Posts", count: blogPosts.length, icon: <FileTextIcon size={16} /> },
    { id: "branding", name: "Branding", count: 2, icon: <PaletteIcon size={16} /> },
    { id: "printing", name: "Printing", count: 2, icon: <PrinterIcon size={16} /> },
    { id: "events", name: "Events", count: 1, icon: <CalendarIcon size={16} /> },
    { id: "office", name: "Office Solutions", count: 1, icon: <BuildingIcon size={16} /> },
    { id: "government", name: "Government", count: 1, icon: <TargetIcon size={16} /> },
    { id: "marketing", name: "Marketing", count: 2, icon: <TrendingUpIcon size={16} /> },
    { id: "design", name: "Design", count: 1, icon: <LightbulbIcon size={16} /> }
  ];

  const featuredPost = blogPosts.find(post => post.featured);

  const filteredPosts = blogPosts.filter(post => {
    if (activeCategory === "all") return true;
    return post.category.toLowerCase() === activeCategory.toLowerCase();
  }).filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * {
          text-shadow: none !important;
        }
        .blog-wrapper {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
      <div className="blog-wrapper min-h-screen bg-gradient-to-b from-white to-[#FF000F]/5 pt-24">
        {/* Hero Section - Shiny Black Gradient */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-300 via-gray-800 to-black text-white py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1600&q=80')] opacity-10"></div>
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                EPIC <span className="text-[#FF000F]/70">Insights</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
                Expert articles on design, printing, and branding trends
              </p>
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearch}
                    placeholder="Search topics, trends, or industry insights..."
                    className="w-full px-6 py-4 rounded-xl bg-black/50 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#FF000F] focus:border-[#FF000F] backdrop-blur-sm"
                  />
                  <SearchIcon className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-20">
            <div className="container mx-auto px-6 lg:px-12">
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl animate-fade-in-up border border-[#FF000F]/20">
                <div className="lg:flex">
                  <div className="lg:w-2/3 relative">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#FF000F] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                        Featured Article
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-[#FF000F] px-3 py-1 rounded-full text-xs font-semibold">
                        {featuredPost.category}
                      </span>
                    </div>
                  </div>
                  <div className="lg:w-1/3 p-8 lg:p-12">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="flex items-center gap-1 text-gray-500 text-sm">
                        <CalendarIcon size={14} className="text-[#FF000F]" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500 text-sm">
                        <ClockIcon size={14} className="text-[#FF000F]" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-600 mb-6">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FF000F] rounded-full flex items-center justify-center shadow-md">
                          <span className="text-white font-bold">EB</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{featuredPost.author}</p>
                          <p className="text-sm text-gray-500">EPIC BLISS Designs</p>
                        </div>
                      </div>
                    </div>
                    <button className="inline-flex items-center gap-2 text-[#FF000F] font-semibold hover:text-[#FF000F]/80 transition-colors group">
                      Read Full Article
                      <ArrowRightIcon size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Categories */}
        <section className="py-10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 animate-fade-in-up flex items-center gap-2 border ${
                    activeCategory === category.id
                      ? 'bg-[#FF000F] text-white shadow-lg border-[#FF000F]'
                      : 'bg-white text-gray-700 hover:bg-[#FF000F]/5 border-[#FF000F]/20 shadow hover:border-[#FF000F]/40'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="text-[#FF000F]">
                    {category.icon}
                  </span>
                  {category.name}
                  <span className={`ml-2 text-sm px-2 py-0.5 rounded-full ${
                    activeCategory === category.id 
                      ? 'bg-white/20' 
                      : 'bg-[#FF000F]/10 text-[#FF000F]'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts
                .filter(post => !post.featured)
                .map((post, index) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group animate-fade-in-up border border-[#FF000F]/20"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-sm text-[#FF000F] px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <CalendarIcon size={12} className="text-[#FF000F]" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <ClockIcon size={12} className="text-[#FF000F]" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#FF000F] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#FF000F]/10 rounded-full flex items-center justify-center">
                            <span className="text-[#FF000F] text-xs font-bold">
                              {post.author.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <span className="text-sm text-gray-700">{post.author}</span>
                        </div>
                        <button className="text-[#FF000F] hover:text-[#FF000F]/80 transition-colors group-hover:translate-x-1 transition-transform">
                          <ArrowRightIcon size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            
            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-[#FF000F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <SearchIcon size={32} className="text-[#FF000F]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No articles found</h3>
                <p className="text-gray-600 max-w-md mx-auto mb-8">
                  Try adjusting your search or filter to find what you're looking for.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-6 py-3 bg-[#FF000F] text-white rounded-lg font-semibold hover:bg-[#FF000F]/80 transition-colors"
                >
                  View All Articles
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Industry Insights */}
        <section className="py-20 bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl p-12 text-center border border-[#FF000F]/20 shadow-lg">
                <div className="w-20 h-20 bg-[#FF000F] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <AwardIcon size={32} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  15+ Years of Industry Experience
                </h2>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center group">
                    <div className="w-12 h-12 bg-[#FF000F] rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <PaletteIcon size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Creative Design</h3>
                    <p className="text-sm text-gray-600">Innovative design solutions</p>
                  </div>
                  <div className="text-center group">
                    <div className="w-12 h-12 bg-[#FF000F]/90 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <PrinterIcon size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Quality Printing</h3>
                    <p className="text-sm text-gray-600">Precision printing services</p>
                  </div>
                  <div className="text-center group">
                    <div className="w-12 h-12 bg-[#FF000F]/80 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <BuildingIcon size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Government Projects</h3>
                    <p className="text-sm text-gray-600">Economic Stimulus Program</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  Stay updated with the latest trends and insights from our team of experts with over 15 years of industry experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Tags */}
        <section className="py-10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Popular Topics</h2>
              <p className="text-gray-600">Browse articles by popular tags</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
              {["Brand Strategy", "Print Technology", "Office Solutions", "Event Branding", "Digital Marketing", "Sustainability", "Government Contracts", "Design Trends", "Client Success", "Quick Turnaround"].map((tag, index) => (
                <button
                  key={index}
                  className="px-4 py-2 bg-white border border-[#FF000F]/20 text-gray-700 rounded-full text-sm hover:bg-[#FF000F]/5 hover:border-[#FF000F]/40 hover:text-[#FF000F] transition-all duration-300 shadow-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-r from-[#FF000F] to-[#FF000F]/80 rounded-3xl p-12 text-white text-center shadow-xl relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                    <MessageIcon size={24} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-bold mb-6">Stay Updated</h2>
                  <p className="text-[#FF000F]/20 mb-8 max-w-md mx-auto">
                    Subscribe to our newsletter for the latest industry insights and company updates delivered to your inbox.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="flex-grow px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <button className="px-6 py-3 bg-white text-[#FF000F] rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-md">
                      Subscribe
                    </button>
                  </div>
                  <p className="text-sm text-[#FF000F]/20 mt-4">
                    No spam. Unsubscribe at any time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-gradient-to-r from-[#FF000F]/5 to-[#FF000F]/10 rounded-3xl p-12 text-center border border-[#FF000F]/20">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Need Expert Design & Printing Solutions?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Contact EPIC BLISS DESIGNS for professional branding, printing, and office equipment solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+254725024084"
                  className="px-6 py-3 bg-[#FF000F] text-white rounded-lg font-semibold hover:bg-[#FF000F]/80 transition-colors shadow-md"
                >
                  Call: +254 725 024 084
                </a>
                <button
                  onClick={() => window.open('https://wa.me/254731767199', '_blank')}
                  className="px-6 py-3 bg-white border-2 border-[#FF000F] text-[#FF000F] rounded-lg font-semibold hover:bg-[#FF000F]/5 transition-colors shadow-sm"
                >
                  WhatsApp Inquiry
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-6">
                Average response time: 1 business day
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;