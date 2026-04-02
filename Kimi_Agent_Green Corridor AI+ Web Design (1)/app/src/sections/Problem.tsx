import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, Clock, Car } from 'lucide-react';

const Problem = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const problems = [
    {
      icon: Clock,
      title: 'Critical Delays',
      description: 'Every minute counts in emergencies. Traffic congestion can cost precious lives.',
    },
    {
      icon: Car,
      title: 'Traffic Gridlock',
      description: 'Urban congestion makes it nearly impossible for emergency vehicles to navigate quickly.',
    },
    {
      icon: AlertTriangle,
      title: 'Lives at Risk',
      description: 'Delayed response times directly impact survival rates in medical emergencies.',
    },
  ];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-4">
            The Problem
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Emergency Vehicles <span className="text-red-500">Stuck in Traffic</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every second matters when lives are on the line. Yet emergency vehicles lose 
            critical time navigating through congested urban streets.
          </p>
        </motion.div>

        {/* Visual Representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-16"
        >
          <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            {/* Animated traffic scene */}
            <div className="relative h-64 sm:h-80 flex items-center justify-center">
              {/* Road */}
              <div className="absolute inset-x-0 h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl" />
              
              {/* Lane markings */}
              <div className="absolute inset-x-0 h-32 flex items-center justify-around">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-16 h-1 bg-yellow-500/30"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>

              {/* Stuck vehicles */}
              <div className="relative flex items-center gap-4 sm:gap-8">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-16 h-10 sm:w-24 sm:h-14 bg-gray-700 rounded-lg flex items-center justify-center"
                    initial={{ x: -50, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  >
                    <Car className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500" />
                  </motion.div>
                ))}

                {/* Ambulance stuck */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8, type: 'spring' }}
                >
                  <div className="w-20 h-12 sm:w-28 sm:h-16 bg-gradient-to-r from-red-600 to-red-500 rounded-lg flex items-center justify-center neon-pulse">
                    <span className="text-white font-bold text-xs sm:text-sm">AMBULANCE</span>
                  </div>
                  {/* Siren lights */}
                  <motion.div
                    className="absolute -top-2 left-2 w-3 h-3 bg-blue-500 rounded-full"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute -top-2 right-2 w-3 h-3 bg-red-500 rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                </motion.div>

                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={`back-${i}`}
                    className="w-16 h-10 sm:w-24 sm:h-14 bg-gray-700 rounded-lg flex items-center justify-center"
                    initial={{ x: 50, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                  >
                    <Car className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500" />
                  </motion.div>
                ))}
              </div>

              {/* Time indicator */}
              <motion.div
                className="absolute top-4 right-4 glass px-4 py-2 rounded-lg"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
              >
                <span className="text-red-400 font-mono text-lg">ETA: +8 minutes</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4 group-hover:bg-red-500/20 transition-colors">
                <problem.icon className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{problem.title}</h3>
              <p className="text-gray-400">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Statistic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 glass-card rounded-2xl px-8 py-6">
            <div className="text-5xl font-bold text-red-500">40%</div>
            <div className="text-left">
              <div className="text-white font-semibold">Of emergency delays</div>
              <div className="text-gray-400 text-sm">are caused by traffic congestion</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
