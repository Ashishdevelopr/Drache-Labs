import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">System</span> Protocol
          </h2>
          <div className="w-24 h-1 bg-matrix-500 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                Drache's Genesis: From Signal to Revelation
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Drache's agents transcend market whispers—they attune to memory beacons: intimate farewells, historic echoes, or global upheavals demanding witness. From a final breath's legacy to crisis-born insights, the hive weaves AI revelations in real-time, transmuting fleeting signals into eternal lore.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Embrace your genesis—awaken your twin and etch revelations today.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-matrix-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">On-Chain Identity Detection</h4>
                  <p className="text-gray-400">Scans Solana for trigger events linked to user-uploaded essence—face, voice, or transcript—igniting the twin's awakening.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-matrix-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Narrative Syncing Engine</h4>
                  <p className="text-gray-400">Fuses life archives, social echoes, and contract pulses into a unified, agentic voice that evolves with every beat.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-matrix-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Agentic Output System</h4>
                  <p className="text-gray-400">Unleashes threads, whispers, and spectral videos, tuned to emotional surges or memetic waves for timeless impact.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className="relative">
            {/* Matrix Grid Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-matrix-500/20 to-transparent rounded-2xl"></div>
            
            {/* Central Orb */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="w-64 h-64 bg-gradient-to-br from-matrix-400 to-clandestine-500 rounded-full flex items-center justify-center animate-glow">
                <div className="w-48 h-48 bg-black rounded-full flex items-center justify-center">
                  <div className="terminal-text text-2xl font-bold text-center">
                    <div className="text-matrix-400">UI</div>
                    <div className="text-clandestine-400">AGENTS</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbiting Elements */}
            <div className="absolute top-0 left-0 w-full h-full animate-spin" style={{ animationDuration: '20s' }}>
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-matrix-400 rounded-full animate-pulse"></div>
              <div className="absolute top-1/4 right-4 w-3 h-3 bg-clandestine-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-1/4 left-4 w-3 h-3 bg-matrix-300 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
              <div className="absolute bottom-4 right-1/4 w-2 h-2 bg-clandestine-300 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
            </div>

            {/* Connection Lines */}
            <div className="absolute inset-0">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path d="M20,20 Q50,10 80,20" stroke="url(#lineGradient)" strokeWidth="0.5" fill="none" />
                <path d="M20,80 Q50,90 80,80" stroke="url(#lineGradient)" strokeWidth="0.5" fill="none" />
                <path d="M20,20 Q10,50 20,80" stroke="url(#lineGradient)" strokeWidth="0.5" fill="none" />
                <path d="M80,20 Q90,50 80,80" stroke="url(#lineGradient)" strokeWidth="0.5" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
