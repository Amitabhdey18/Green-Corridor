import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Camera, Brain, TrafficCone, Monitor, ArrowRight } from 'lucide-react';

const Solution = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      icon: Camera,
      title: 'Detect',
      description: 'AI-powered cameras identify emergency vehicles in real-time with 99.5% accuracy.',
      color: '#00FF9C',
    },
    {
      icon: Brain,
      title: 'Decide',
      description: 'Machine learning algorithms calculate the optimal route and timing.',
      color: '#00D4AA',
    },
    {
      icon: TrafficCone,
      title: 'Act',
      description: 'Traffic signals dynamically adjust to create a clear green corridor.',
      color: '#00B896',
    },
    {
      icon: Monitor,
      title: 'Display',
      description: 'Real-time dashboard provides complete visibility and control.',
      color: '#009C82',
    },
  ];

  return (
    <section ref={ref} id="solution" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#051a12] to-black" />
      
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00FF9C]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30 text-[#00FF9C] text-sm mb-4">
            Our Solution
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            How <span className="gradient-text">Green Corridor AI+</span> Works
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A seamless 4-step process that transforms emergency response 
            through intelligent automation.
          </p>
        </motion.div>

        {/* Steps Flow */}
        <div className="relative">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00FF9C] via-[#00D4AA] to-[#009C82]"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5 }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-[#00FF9C] flex items-center justify-center text-black font-bold text-sm z-10">
                  {index + 1}
                </div>

                {/* Card */}
                <div className="glass-card rounded-2xl p-6 h-full hover:border-[#00FF9C]/50 transition-all duration-300 group">
                  {/* Icon */}
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <step.icon 
                      className="w-8 h-8 transition-colors" 
                      style={{ color: step.color }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>

                  {/* Arrow - mobile only */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-6">
                      <ArrowRight className="w-6 h-6 text-[#00FF9C]" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <div className="glass-card rounded-3xl p-8 sm:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Process Animation */}
              <div className="relative h-64 sm:h-80">
                {/* Central hub */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-[#00FF9C] to-[#00D4AA] flex items-center justify-center neon-glow"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Brain className="w-10 h-10 text-black" />
                </motion.div>

                {/* Orbiting elements */}
                {[
                  { icon: Camera, angle: 0, label: 'Detect' },
                  { icon: Brain, angle: 90, label: 'Decide' },
                  { icon: TrafficCone, angle: 180, label: 'Act' },
                  { icon: Monitor, angle: 270, label: 'Display' },
                ].map((item, i) => {
                  const radius = 100;
                  const x = Math.cos((item.angle * Math.PI) / 180) * radius;
                  const y = Math.sin((item.angle * Math.PI) / 180) * radius;
                  
                  return (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2"
                      initial={{ x: 0, y: 0, opacity: 0 }}
                      animate={isInView ? { 
                        x: x - 28, 
                        y: y - 28, 
                        opacity: 1 
                      } : {}}
                      transition={{ duration: 0.8, delay: 1 + i * 0.2 }}
                    >
                      <div className="w-14 h-14 rounded-xl glass flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-[#00FF9C]" />
                      </div>
                      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400 whitespace-nowrap">
                        {item.label}
                      </span>
                    </motion.div>
                  );
                })}

                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
                  <motion.circle
                    cx="50%"
                    cy="50%"
                    r="100"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 2, delay: 1 }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00FF9C" />
                      <stop offset="100%" stopColor="#00D4AA" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Right: Benefits */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                  Seamless Integration, <span className="gradient-text">Maximum Impact</span>
                </h3>
                <ul className="space-y-4">
                  {[
                    'Works with existing traffic infrastructure',
                    'No manual intervention required',
                    'Sub-second response time',
                    'Scalable to entire city networks',
                    '24/7 autonomous operation',
                  ].map((benefit, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 1.2 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#00FF9C]/20 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-[#00FF9C]" />
                      </div>
                      <span className="text-gray-300">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Solution;
