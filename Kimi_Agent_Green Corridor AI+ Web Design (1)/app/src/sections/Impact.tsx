import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, Heart, Clock, Building2, Users, Globe } from 'lucide-react';

const Impact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [counts, setCounts] = useState({
    timeSaved: 0,
    efficiency: 0,
    lives: 0,
    cities: 0,
  });

  // Animate counters
  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      timeSaved: 40,
      efficiency: 85,
      lives: 1000,
      cities: 50,
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        timeSaved: Math.floor(targets.timeSaved * easeOut),
        efficiency: Math.floor(targets.efficiency * easeOut),
        lives: Math.floor(targets.lives * easeOut),
        cities: Math.floor(targets.cities * easeOut),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [isInView]);

  const impacts = [
    {
      icon: Clock,
      title: 'Response Time Reduction',
      description: 'Dramatically reduce emergency vehicle response times through intelligent traffic coordination.',
      stat: `${counts.timeSaved}%`,
      statLabel: 'Time Saved',
      color: '#00FF9C',
    },
    {
      icon: TrendingUp,
      title: 'Efficiency Improvement',
      description: 'Optimize traffic flow and reduce congestion for all vehicles, not just emergencies.',
      stat: `${counts.efficiency}%`,
      statLabel: 'More Efficient',
      color: '#00D4AA',
    },
    {
      icon: Heart,
      title: 'Lives Saved',
      description: 'Every second counts in medical emergencies. Faster response means more lives saved.',
      stat: `${counts.lives}+`,
      statLabel: 'Lives/Year',
      color: '#FF6B6B',
    },
    {
      icon: Building2,
      title: 'Smart City Ready',
      description: 'Scalable infrastructure that grows with your city and integrates with existing systems.',
      stat: `${counts.cities}+`,
      statLabel: 'Cities Ready',
      color: '#00B896',
    },
  ];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a1a12] to-black" />
      
      {/* Large glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#00FF9C]/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30 text-[#00FF9C] text-sm mb-4">
            Impact
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Making a <span className="gradient-text">Real Difference</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Green Corridor AI+ doesn&apos;t just optimize traffic—it saves lives 
            and transforms emergency response in cities worldwide.
          </p>
        </motion.div>

        {/* Impact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover:border-[#00FF9C]/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-6">
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${impact.color}15` }}
                >
                  <impact.icon className="w-7 h-7" style={{ color: impact.color }} />
                </div>
                <div className="text-right">
                  <div 
                    className="text-4xl font-bold"
                    style={{ color: impact.color }}
                  >
                    {impact.stat}
                  </div>
                  <div className="text-sm text-gray-500">{impact.statLabel}</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00FF9C] transition-colors">
                {impact.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {impact.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial / Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          {/* Quote marks */}
          <div className="absolute top-4 left-4 text-8xl text-[#00FF9C]/10 font-serif">&ldquo;</div>
          <div className="absolute bottom-4 right-4 text-8xl text-[#00FF9C]/10 font-serif rotate-180">&ldquo;</div>
          
          <blockquote className="relative z-10">
            <p className="text-xl sm:text-2xl md:text-3xl text-white font-light italic mb-6">
              In emergency medicine, every second is the difference between life and death. 
              Green Corridor AI+ gives us those critical seconds back.
            </p>
            <footer className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00FF9C] to-[#00D4AA] flex items-center justify-center">
                <Users className="w-6 h-6 text-black" />
              </div>
              <div className="text-left">
                <div className="text-white font-semibold">Dr. Sarah Chen</div>
                <div className="text-gray-500 text-sm">Emergency Medical Director</div>
              </div>
            </footer>
          </blockquote>
        </motion.div>

        {/* Global Impact */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 glass-card rounded-full px-6 py-3">
            <Globe className="w-5 h-5 text-[#00FF9C]" />
            <span className="text-gray-300">Ready to deploy in cities worldwide</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
