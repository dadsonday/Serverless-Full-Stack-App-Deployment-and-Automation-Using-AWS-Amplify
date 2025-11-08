import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  Users, 
  Briefcase, 
  Mail,
  Menu
} from 'lucide-react';

// Simple Card components
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg border ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={className}>
    {children}
  </div>
);

const Button = ({ children, className = "", ...props }) => (
  <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${className}`} {...props}>
    {children}
  </button>
);

function App() {
  const services = [
    {
      icon: <TrendingUp className="w-12 h-12 text-blue-500" />,
      title: "Digital Marketing",
      desc: "Boost your online presence with data-driven strategies"
    },
    {
      icon: <Target className="w-12 h-12 text-green-500" />,
      title: "SEO Optimization",
      desc: "Rank higher on search engines and attract more customers"
    },
    {
      icon: <Users className="w-12 h-12 text-purple-500" />,
      title: "Social Media Management",
      desc: "Engage your audience across all social platforms"
    }
  ];

  const portfolio = [
    {
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      title: "E-commerce Growth",
      desc: "Increased online sales by 300% for retail client"
    },
    {
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      title: "Brand Awareness Campaign",
      desc: "Built brand recognition for startup company"
    },
    {
      img: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=400&h=300&fit=crop",
      title: "Social Media Strategy",
      desc: "Grew social following by 500% in 6 months"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Elevate Digital</h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-600 hover:text-blue-600 transition-colors">Services</a>
            <a href="#portfolio" className="text-gray-600 hover:text-blue-600 transition-colors">Portfolio</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
          </nav>
          <Button className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-6">
            Elevate Your Digital Presence
          </h1>
          <p className="text-xl mb-8 text-blue-100">
            We help businesses grow through strategic digital marketing, SEO, and social media management.
          </p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
            Get Started Today
          </Button>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card className="rounded-2xl shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">{s.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-gray-600">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10 flex items-center justify-center gap-2">
          <Briefcase className="w-6 h-6 text-blue-500" /> Our Portfolio
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {portfolio.map((item, i) => (
            <Card key={i} className="shadow-md rounded-2xl overflow-hidden">
              <img src={item.img} alt={item.title} className="w-full h-48 object-cover" />
              <CardContent className="p-4 text-left">
                <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">What Our Clients Say</h2>
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
          <Card className="p-6 shadow-md">
            <p>"Their marketing strategies doubled our online sales in three months!"</p>
            <h4 className="mt-4 font-semibold">— Alex Johnson, CEO of FreshTech</h4>
          </Card>
          <Card className="p-6 shadow-md">
            <p>"Amazing team with creative solutions and great communication."</p>
            <h4 className="mt-4 font-semibold">— Sarah Lee, Founder of EcoGlow</h4>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Let's Grow Together</h2>
        <p className="text-gray-600 mb-6">Reach out and let's discuss your next big marketing campaign.</p>
        <form action="https://your-api-gateway-url/contact" method="POST" className="max-w-md mx-auto flex flex-col gap-4">
          <input name="name" type="text" placeholder="Your Name" required className="p-3 rounded-lg border" />
          <input name="email" type="email" placeholder="Your Email" required className="p-3 rounded-lg border" />
          <textarea name="message" placeholder="Your Message" required className="p-3 rounded-lg border h-32" />
          <Button type="submit" className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white">
            <Mail className="w-4 h-4 mr-2" /> Send Message
          </Button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-800 text-white text-sm">
        © {new Date().getFullYear()} Elevate Digital. All rights reserved.
      </footer>
    </div>
  );
}

export default App;