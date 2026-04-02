import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Cpu, Lightbulb, Wifi, Code, Settings, Power } from 'lucide-react';

const Hardware = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [signalState, setSignalState] = useState<'green' | 'yellow' | 'red'>('red');

  // Cycle through signal states
  useEffect(() => {
    if (!isInView) return;
    
    const cycle = () => {
      setSignalState('green');
      setTimeout(() => setSignalState('yellow'), 3000);
      setTimeout(() => setSignalState('red'), 4500);
    };

    cycle();
    const interval = setInterval(cycle, 6000);

    return () => clearInterval(interval);
  }, [isInView]);

  const components = [
    {
      icon: Cpu,
      title: 'Arduino Controller',
      description: 'Central processing unit that handles signal logic and communication.',
      specs: 'Arduino Uno R3 / Mega 2560',
    },
    {
      icon: Lightbulb,
      title: 'LED Traffic Lights',
      description: 'RGB LED arrays that simulate real traffic signal behavior.',
      specs: '12V RGB LED Modules',
    },
    {
      icon: Wifi,
      title: 'Wireless Module',
      description: 'Enables remote control and real-time synchronization.',
      specs: 'ESP8266 WiFi Module',
    },
    {
      icon: Code,
      title: 'Custom Firmware',
      description: 'Optimized code for sub-second response times.',
      specs: 'C++ / Arduino IDE',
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
            Hardware Demo
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Built with <span className="gradient-text">Real Hardware</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our prototype uses Arduino and LED components to demonstrate 
            the complete traffic control system in action.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hardware Components */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {components.map((component, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl p-5 hover:border-[#00FF9C]/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#00FF9C]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00FF9C]/20 transition-colors">
                    <component.icon className="w-6 h-6 text-[#00FF9C]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-semibold text-white">{component.title}</h3>
                      <span className="text-xs text-[#00FF9C] bg-[#00FF9C]/10 px-2 py-1 rounded">
                        {component.specs}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{component.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Traffic Light Demo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="glass-card rounded-3xl p-8">
              {/* Traffic Light Housing */}
              <div className="relative">
                {/* Housing */}
                <div className="w-32 h-80 bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl p-4 shadow-2xl">
                  {/* Top light - Red */}
                  <div className="h-1/3 flex items-center justify-center p-2">
                    <motion.div
                      className={`w-20 h-20 rounded-full transition-all duration-300 ${
                        signalState === 'red' ? 'led-red' : 'bg-gray-800'
                      }`}
                      animate={signalState === 'red' ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  </div>
                  
                  {/* Middle light - Yellow */}
                  <div className="h-1/3 flex items-center justify-center p-2">
                    <motion.div
                      className={`w-20 h-20 rounded-full transition-all duration-300 ${
                        signalState === 'yellow' ? 'led-yellow' : 'bg-gray-800'
                      }`}
                      animate={signalState === 'yellow' ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  </div>
                  
                  {/* Bottom light - Green */}
                  <div className="h-1/3 flex items-center justify-center p-2">
                    <motion.div
                      className={`w-20 h-20 rounded-full transition-all duration-300 ${
                        signalState === 'green' ? 'led-green' : 'bg-gray-800'
                      }`}
                      animate={signalState === 'green' ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  </div>
                </div>

                {/* Pole */}
                <div className="w-4 h-24 bg-gradient-to-b from-gray-700 to-gray-800 mx-auto" />
                
                {/* Base */}
                <div className="w-20 h-4 bg-gray-800 rounded-full mx-auto" />

                {/* Status indicator */}
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full">
                  <div className="glass rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Power className="w-4 h-4 text-[#00FF9C]" />
                      <span className="text-xs text-gray-400">Status</span>
                    </div>
                    <div className={`text-sm font-semibold ${
                      signalState === 'green' ? 'text-[#00FF9C]' :
                      signalState === 'yellow' ? 'text-yellow-400' : 'text-red-500'
                    }`}>
                      {signalState === 'green' ? 'GO' : 
                       signalState === 'yellow' ? 'CAUTION' : 'STOP'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Control buttons */}
              <div className="mt-8 flex justify-center gap-3">
                <button
                  onClick={() => setSignalState('red')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    signalState === 'red' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Red
                </button>
                <button
                  onClick={() => setSignalState('yellow')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    signalState === 'yellow' 
                      ? 'bg-yellow-500 text-black' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Yellow
                </button>
                <button
                  onClick={() => setSignalState('green')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    signalState === 'green' 
                      ? 'bg-[#00FF9C] text-black' 
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Green
                </button>
              </div>

              {/* Auto toggle */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <Settings className="w-4 h-4 text-gray-500" />
                <span className="text-xs text-gray-500">Auto-cycling enabled</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technical specs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Response Time', value: '<100ms' },
            { label: 'Power', value: '5V DC' },
            { label: 'Connectivity', value: 'WiFi/BT' },
            { label: 'Range', value: '100m+' },
          ].map((spec, index) => (
            <div key={index} className="glass rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-[#00FF9C]">{spec.value}</div>
              <div className="text-sm text-gray-500">{spec.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hardware;
