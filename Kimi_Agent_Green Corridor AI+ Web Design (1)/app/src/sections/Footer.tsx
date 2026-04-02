import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone,
  Heart,
  Activity,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const teamMembers = [
    'Alex Chen',
    'Sarah Johnson',
    'Michael Park',
    'Emma Wilson',
  ];

  const quickLinks = [
    { label: 'Problem', href: '#problem' },
    { label: 'Solution', href: '#solution' },
    { label: 'Features', href: '#features' },
    { label: 'Demo', href: '#live-simulation' },
    { label: 'Hardware', href: '#hardware' },
    { label: 'Impact', href: '#impact' },
    { label: 'Future', href: '#future' },
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer ref={ref} id="footer" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-[#0a0a0a]" />
      
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00FF9C]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00FF9C] to-[#00D4AA] flex items-center justify-center">
                <Activity className="w-5 h-5 text-black" />
              </div>
              <span className="text-2xl font-bold text-white">
                Green Corridor <span className="gradient-text">AI+</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              AI-powered emergency vehicle detection and dynamic traffic control 
              system that saves lives by creating instant green corridors.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-[#00FF9C] hover:border-[#00FF9C]/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#00FF9C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#00FF9C] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Innovation Hub<br />
                  Tech District, City 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#00FF9C] flex-shrink-0" />
                <a href="mailto:team@greencorridor.ai" className="text-gray-400 hover:text-[#00FF9C] transition-colors">
                  team@greencorridor.ai
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#00FF9C] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-gray-400 hover:text-[#00FF9C] transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card rounded-2xl p-6 mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-semibold mb-1">Meet the Team</h3>
              <p className="text-gray-400 text-sm">
                Built with passion at the Smart City Hackathon 2024
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {teamMembers.map((member, i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-full glass text-sm text-gray-300"
                >
                  {member}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10"
        >
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>for smarter, safer cities</span>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-gray-500 text-sm">
              © 2024 Green Corridor AI+. All rights reserved.
            </span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-[#00FF9C] hover:border-[#00FF9C]/50 transition-all"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Hackathon Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <span className="text-xs text-gray-500">Project for</span>
            <span className="text-xs text-[#00FF9C] font-medium">Smart City Hackathon 2024</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
