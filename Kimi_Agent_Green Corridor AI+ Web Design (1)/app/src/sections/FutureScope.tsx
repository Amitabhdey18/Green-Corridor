import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Landmark, 
  MapPin, 
  Car, 
  Brain, 
  Shield, 
  Zap,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const FutureScope = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const roadmap = [
    {
      phase: 'Phase 1',
      title: 'Government Integration',
      description: 'Partner with city municipalities to integrate with existing traffic infrastructure.',
      icon: Landmark,
      status: 'In Progress',
      features: [
        'Municipal API integration',
        'Regulatory compliance',
        'Public-private partnerships',
      ],
    },
    {
      phase: 'Phase 2',
      title: 'GPS Tracking Enhancement',
      description: 'Real-time GPS tracking for precise vehicle location and predictive routing.',
      icon: MapPin,
      status: 'Planned',
      features: [
        'Vehicle GPS integration',
        'Predictive route analysis',
        'Real-time location sharing',
      ],
    },
    {
      phase: 'Phase 3',
      title: 'Multi-Vehicle Coordination',
      description: 'Handle multiple emergency vehicles simultaneously with intelligent prioritization.',
      icon: Car,
      status: 'Planned',
      features: [
        'Multi-vehicle routing',
        'Priority-based scheduling',
        'Collision avoidance',
      ],
    },
    {
      phase: 'Phase 4',
      title: 'AI-Powered Predictions',
      description: 'Machine learning models that predict emergencies before they happen.',
      icon: Brain,
      status: 'Research',
      features: [
        'Pattern recognition',
        'Predictive analytics',
        'Proactive routing',
      ],
    },
  ];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30 text-[#00FF9C] text-sm mb-4">
            Future Roadmap
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            What&apos;s <span className="gradient-text">Coming Next</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our vision extends beyond today. Here&apos;s how Green Corridor AI+ 
            will evolve to serve smarter, safer cities.
          </p>
        </motion.div>

        {/* Roadmap */}
        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00FF9C]/20 via-[#00FF9C]/50 to-[#00FF9C]/20" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roadmap.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="relative"
              >
                {/* Timeline dot - desktop */}
                <div className="hidden lg:flex absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black border-2 border-[#00FF9C] items-center justify-center z-10">
                  <div className="w-3 h-3 rounded-full bg-[#00FF9C]" />
                </div>

                <div className="glass-card rounded-2xl p-6 h-full hover:border-[#00FF9C]/30 transition-all duration-300 group mt-4">
                  {/* Phase badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-[#00FF9C] bg-[#00FF9C]/10 px-3 py-1 rounded-full">
                      {item.phase}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.status === 'In Progress' 
                        ? 'bg-green-500/20 text-green-400' 
                        : item.status === 'Planned'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#00FF9C]/10 flex items-center justify-center mb-4 group-hover:bg-[#00FF9C]/20 transition-colors">
                    <item.icon className="w-6 h-6 text-[#00FF9C]" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00FF9C] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {item.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-2">
                    {item.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-[#00FF9C] flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 glass-card rounded-3xl p-8 sm:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Our Vision for <span className="gradient-text">2030</span>
              </h3>
              <p className="text-gray-400 text-lg mb-6">
                By 2030, we envision Green Corridor AI+ deployed in 500+ cities worldwide, 
                saving millions of lives through intelligent traffic management.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: 'Zero traffic-related emergency delays' },
                  { icon: Zap, text: 'Instant response across entire cities' },
                  { icon: Brain, text: 'Predictive emergency routing' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#00FF9C]/10 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-[#00FF9C]" />
                    </div>
                    <span className="text-gray-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats visualization */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '500+', label: 'Cities' },
                { value: '10M+', label: 'Lives Saved' },
                { value: '50%', label: 'Avg. Time Saved' },
                { value: '100%', label: 'Coverage' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">
            Want to be part of the future of smart cities?
          </p>
          <button 
            onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00FF9C] text-black font-semibold hover:bg-[#00DD88] transition-colors"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FutureScope;
