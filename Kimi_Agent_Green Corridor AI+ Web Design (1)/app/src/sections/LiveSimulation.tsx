import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { MapPin, Navigation, Clock, Activity, Siren } from 'lucide-react';

const LiveSimulation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [vehiclePosition, setVehiclePosition] = useState(0);
  const [etaSaved, setEtaSaved] = useState(0);

  // Animate vehicle along the route
  useEffect(() => {
    if (!isInView) return;
    
    const interval = setInterval(() => {
      setVehiclePosition((prev) => {
        if (prev >= 100) {
          setEtaSaved(4);
          return 0;
        }
        return prev + 0.5;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isInView]);

  // Update ETA saved as vehicle progresses
  useEffect(() => {
    const saved = Math.floor((vehiclePosition / 100) * 4);
    setEtaSaved(saved);
  }, [vehiclePosition]);

  return (
    <section ref={ref} id="live-simulation" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a1a12] to-black" />
      
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[#00FF9C]/5 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30 text-[#00FF9C] text-sm mb-4">
            Live Demo
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            See It <span className="gradient-text">In Action</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Watch how Green Corridor AI+ creates an instant path for emergency vehicles.
          </p>
        </motion.div>

        {/* Simulation Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-3xl overflow-hidden"
        >
          {/* Map Header */}
          <div className="bg-black/50 border-b border-white/10 p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#00FF9C] animate-pulse" />
                <span className="text-sm text-gray-300">Live Simulation</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/30">
                <Siren className="w-4 h-4 text-[#00FF9C]" />
                <span className="text-sm text-[#00FF9C]">Ambulance Detected</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-gray-500">ETA Saved</div>
                <div className="text-xl font-bold text-[#00FF9C]">{etaSaved} min</div>
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="relative h-[400px] sm:h-[500px] bg-[#0a0a0a]">
            {/* Grid background */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />

            {/* Streets */}
            <svg className="absolute inset-0 w-full h-full">
              {/* Horizontal streets */}
              <line x1="0" y1="25%" x2="100%" y2="25%" stroke="#2a2a2a" strokeWidth="20" />
              <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#2a2a2a" strokeWidth="20" />
              <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#2a2a2a" strokeWidth="20" />
              
              {/* Vertical streets */}
              <line x1="20%" y1="0" x2="20%" y2="100%" stroke="#2a2a2a" strokeWidth="20" />
              <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#2a2a2a" strokeWidth="20" />
              <line x1="80%" y1="0" x2="80%" y2="100%" stroke="#2a2a2a" strokeWidth="20" />

              {/* Green corridor route */}
              <motion.path
                d="M 10% 50% L 50% 50% L 50% 25% L 90% 25%"
                fill="none"
                stroke="#00FF9C"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="route-glow"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.5 }}
              />

              {/* Route glow effect */}
              <motion.path
                d="M 10% 50% L 50% 50% L 50% 25% L 90% 25%"
                fill="none"
                stroke="#00FF9C"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.2"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </svg>

            {/* Traffic lights */}
            {[
              { x: '48%', y: '25%', status: 'green' },
              { x: '50%', y: '48%', status: 'green' },
              { x: '18%', y: '50%', status: 'green' },
              { x: '82%', y: '25%', status: 'green' },
              { x: '48%', y: '75%', status: 'red' },
              { x: '20%', y: '23%', status: 'red' },
            ].map((light, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{ left: light.x, top: light.y }}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className={`w-4 h-4 rounded-full ${
                  light.status === 'green' ? 'led-green' : 'led-red'
                }`} />
              </motion.div>
            ))}

            {/* Start point */}
            <motion.div
              className="absolute"
              style={{ left: '8%', top: '48%' }}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center neon-glow">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs text-gray-400 mt-1">Hospital</span>
              </div>
            </motion.div>

            {/* End point */}
            <motion.div
              className="absolute"
              style={{ left: '88%', top: '23%' }}
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center neon-glow">
                  <Navigation className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs text-gray-400 mt-1">Emergency</span>
              </div>
            </motion.div>

            {/* Moving ambulance */}
            <motion.div
              className="absolute"
              style={{
                left: `calc(8% + ${vehiclePosition * 0.8}%)`,
                top: vehiclePosition < 50 ? '46%' : `calc(46% - ${(vehiclePosition - 50) * 0.42}%)`,
              }}
              transition={{ type: 'tween', ease: 'linear' }}
            >
              <div className="relative">
                <div className="w-10 h-6 bg-gradient-to-r from-red-600 to-red-500 rounded flex items-center justify-center neon-pulse">
                  <Siren className="w-4 h-4 text-white" />
                </div>
                {/* Siren lights */}
                <motion.div
                  className="absolute -top-1 left-1 w-2 h-2 bg-blue-400 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -top-1 right-1 w-2 h-2 bg-red-400 rounded-full"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                />
              </div>
            </motion.div>

            {/* Stats overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="glass rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-[#00FF9C]" />
                  <span className="text-xs text-gray-400">System Status</span>
                </div>
                <div className="text-sm text-white">All intersections synced</div>
              </div>

              <div className="glass rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-[#00FF9C]" />
                  <span className="text-xs text-gray-400">Time Saved</span>
                </div>
                <div className="text-2xl font-bold text-[#00FF9C]">{etaSaved}:00</div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="bg-black/50 border-t border-white/10 p-4 flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full led-green" />
              <span className="text-sm text-gray-400">Green Corridor</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full led-red" />
              <span className="text-sm text-gray-400">Normal Traffic</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-[#00FF9C]" />
              <span className="text-sm text-gray-400">Optimal Route</span>
            </div>
          </div>
        </motion.div>

        {/* Demo Controls Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-sm">
            The simulation demonstrates real-time route optimization and traffic signal coordination.
            <br />
            Green lights automatically sync to create an uninterrupted path.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveSimulation;
