import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Scan, 
  Route, 
  TrafficCone, 
  LayoutDashboard, 
  BarChart3,
  Zap,
  Shield,
  Wifi
} from 'lucide-react';

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Scan,
      title: 'AI Vehicle Detection',
      description: 'Advanced computer vision algorithms detect emergency vehicles with 99.5% accuracy, even in challenging conditions.',
      highlight: '99.5% Accuracy',
    },
    {
      icon: Route,
      title: 'Smart Route Optimization',
      description: 'Real-time traffic analysis finds the fastest path and coordinates multiple intersections simultaneously.',
      highlight: 'Real-time',
    },
    {
      icon: TrafficCone,
      title: 'Dynamic Traffic Signals',
      description: 'Automatically adjusts traffic light timings to create seamless green corridors for emergency vehicles.',
      highlight: '<2s Response',
    },
    {
      icon: LayoutDashboard,
      title: 'Real-Time Dashboard',
      description: 'Comprehensive monitoring interface showing live traffic status, active corridors, and system health.',
      highlight: 'Live Data',
    },
    {
      icon: BarChart3,
      title: 'Impact Analytics',
      description: 'Detailed reports on time saved, efficiency gains, and system performance metrics.',
      highlight: 'Insights',
    },
    {
      icon: Zap,
      title: 'Instant Response',
      description: 'Sub-second detection and signal adjustment ensures zero delay in emergency response.',
      highlight: 'Lightning Fast',
    },
  ];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(#00FF9C 1px, transparent 1px), linear-gradient(90deg, #00FF9C 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30 text-[#00FF9C] text-sm mb-4">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Powerful <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Cutting-edge technology that transforms how cities handle emergency response.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:border-[#00FF9C]/50 transition-all duration-500 relative overflow-hidden">
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00FF9C]/0 to-[#00FF9C]/0 group-hover:from-[#00FF9C]/5 group-hover:to-transparent transition-all duration-500" />
                
                {/* Highlight badge */}
                <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30">
                  <span className="text-xs text-[#00FF9C] font-medium">{feature.highlight}</span>
                </div>

                {/* Icon */}
                <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-[#00FF9C]/20 to-[#00FF9C]/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-[#00FF9C]" />
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-[#00FF9C] transition-colors">
                  {feature.title}
                </h3>
                <p className="relative text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00FF9C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Shield, label: 'Reliability', value: '99.9%' },
            { icon: Wifi, label: 'Uptime', value: '24/7' },
            { icon: Zap, label: 'Response', value: '<2s' },
            { icon: Scan, label: 'Detection', value: '99.5%' },
          ].map((stat, index) => (
            <div key={index} className="glass rounded-xl p-4 text-center">
              <stat.icon className="w-6 h-6 text-[#00FF9C] mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
