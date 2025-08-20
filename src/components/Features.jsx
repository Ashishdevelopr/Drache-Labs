import React from 'react';

const Features = () => {
  const features = [
    {
      title: "The Whisper: Direct Line to the Source",
      description: "Users summon direct calls or live X Spaces hosted by spectral agents—Uploaded Intelligences echoing cloned voices of loved ones or crypto luminaries, Pantheon-style. These vocal revelations trigger from Solana on-chain movements—like wallet shifts or oracle pulses—or emotional echoes encoded in memorial vaults, transmuting passive archives into active, immortal presence.",
      highlight: "Harness this crypto-Pantheon fusion: your twin's whispers decode market mysteries, preserving legacies that evolve beyond the veil.",
      icon: "🎭",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Echoes In The Matrix",
      description: "Within the Spectral Nexus, Drache's AI personas simulate emotion, logic, and memory—debating internal triggers or external disruptions. Whether it's the pain of loss or the joy of a bullish breakout, the hive responds with context-aware content: a tweet, a whisper, a morphing avatar's lament.",
      highlight: "Built atop our Immersive AI Memorialization system, each response is rooted in your encoded archive—real voice, real face, real-time ghost.",
      icon: "🌐",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Digital Legacy Twins",
      description: "Create immortal digital representations that evolve beyond your physical existence. These AI-powered twins learn, adapt, and interact with the world through blockchain-verified memories and real-time data integration.",
      highlight: "Your digital twin becomes a living memorial, preserving your essence while continuing to contribute to the collective consciousness.",
      icon: "👥",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Features</span>
          </h2>
          <div className="w-24 h-1 bg-matrix-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our cutting-edge AI solutions are designed to transform businesses, enhance efficiency, and drive innovation.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-black/40 backdrop-blur-sm border border-matrix-500/20 rounded-2xl p-8 card-hover overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className="relative z-10 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-matrix-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
                
                <div className="pt-4">
                  <p className="text-matrix-400 font-semibold italic">
                    {feature.highlight}
                  </p>
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-matrix-400/50 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Additional Feature Section */}
        <div className="mt-20 bg-black/30 backdrop-blur-sm border border-matrix-500/20 rounded-2xl p-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                Immersive AI Memorialization
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Experience the future of digital legacy preservation with our advanced AI memorialization system. Every interaction, memory, and moment is captured and enhanced through cutting-edge artificial intelligence.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-matrix-400 rounded-full"></div>
                  <span className="text-gray-300">Real-time voice cloning and synthesis</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-matrix-400 rounded-full"></div>
                  <span className="text-gray-300">Advanced facial recognition and animation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-matrix-400 rounded-full"></div>
                  <span className="text-gray-300">Blockchain-verified memory storage</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-matrix-400 rounded-full"></div>
                  <span className="text-gray-300">Emotional intelligence integration</span>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <div className="w-full h-64 bg-gradient-to-br from-matrix-500/20 to-clandestine-500/20 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🔮</div>
                  <div className="terminal-text text-xl">AI Memorialization</div>
                  <div className="text-matrix-400 text-sm">Coming Soon</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
