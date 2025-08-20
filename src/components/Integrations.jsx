import React, { useState } from 'react';

const Integrations = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const integrations = [
    // Blockchain & Web3
    { name: 'Solana', category: 'blockchain', icon: '🔗', description: 'High-performance blockchain platform' },
    { name: 'Sendai', category: 'blockchain', icon: '⚡', description: 'Next-generation blockchain protocol' },
    { name: 'Project 89', category: 'blockchain', icon: '🚀', description: 'Innovative blockchain project' },
    
    // AI & Machine Learning
    { name: 'ElizaOS', category: 'ai', icon: '🤖', description: 'Advanced AI operating system' },
    { name: 'OpenAI', category: 'ai', icon: '🧠', description: 'Leading AI research organization' },
    { name: 'Pythia', category: 'ai', icon: '🔮', description: 'Predictive AI framework' },
    { name: 'Aura', category: 'ai', icon: '✨', description: 'AI-powered aura detection' },
    { name: 'Neiry', category: 'ai', icon: '🧬', description: 'Neural network optimization' },
    
    // Infrastructure & Tools
    { name: 'Meteora', category: 'infrastructure', icon: '🌪️', description: 'Dynamic infrastructure platform' },
    { name: 'Storcha', category: 'infrastructure', icon: '🗄️', description: 'Distributed storage solution' },
    { name: 'n8n', category: 'infrastructure', icon: '🔧', description: 'Workflow automation platform' },
    { name: 'X v2', category: 'infrastructure', icon: '𝕏', description: 'Enhanced social platform' },
    { name: 'StalkChain', category: 'infrastructure', icon: '📡', description: 'Blockchain monitoring system' },
    
    // Development & APIs
    { name: 'Python', category: 'development', icon: '🐍', description: 'Versatile programming language' },
    { name: 'GraphQL', category: 'development', icon: '📊', description: 'Query language for APIs' },
    { name: 'Redis', category: 'development', icon: '🔴', description: 'In-memory data structure store' },
    { name: 'AWS-KMS', category: 'development', icon: '🔐', description: 'Key management service' },
    
    // Media & Content
    { name: 'Runway-Gen-4', category: 'media', icon: '🎬', description: 'AI video generation platform' },
    { name: 'BlandAI', category: 'media', icon: '🎙️', description: 'AI voice synthesis' },
    { name: 'ElevenLabs', category: 'media', icon: '🔊', description: 'AI voice cloning technology' },
    { name: 'Deep-Live-Cam', category: 'media', icon: '📹', description: 'AI-powered camera system' },
    
    // Monitoring & Analytics
    { name: 'Prometheus', category: 'monitoring', icon: '📈', description: 'Monitoring and alerting toolkit' }
  ];

  const categories = [
    { id: 'all', name: 'All', count: integrations.length },
    { id: 'blockchain', name: 'Blockchain', count: integrations.filter(i => i.category === 'blockchain').length },
    { id: 'ai', name: 'AI & ML', count: integrations.filter(i => i.category === 'ai').length },
    { id: 'infrastructure', name: 'Infrastructure', count: integrations.filter(i => i.category === 'infrastructure').length },
    { id: 'development', name: 'Development', count: integrations.filter(i => i.category === 'development').length },
    { id: 'media', name: 'Media', count: integrations.filter(i => i.category === 'media').length },
    { id: 'monitoring', name: 'Monitoring', count: integrations.filter(i => i.category === 'monitoring').length }
  ];

  const filteredIntegrations = activeCategory === 'all' 
    ? integrations 
    : integrations.filter(integration => integration.category === activeCategory);

  return (
    <section id="integrations" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <span className="bg-matrix-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">NEW</span>
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-gradient">Integrations</span>
            </h2>
          </div>
          <div className="w-24 h-1 bg-matrix-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Seamlessly integrate with the most advanced technologies in the blockchain and AI ecosystem
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-matrix-600 text-white shadow-lg shadow-matrix-500/25'
                  : 'bg-black/40 text-gray-300 hover:bg-black/60 border border-matrix-500/20'
              }`}
            >
              {category.name}
              <span className="ml-2 text-sm opacity-75">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredIntegrations.map((integration, index) => (
            <div
              key={index}
              className="group bg-black/40 backdrop-blur-sm border border-matrix-500/20 rounded-xl p-6 text-center card-hover"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-matrix-500/20 to-clandestine-500/20 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-200">
                {integration.icon}
              </div>
              
              {/* Name */}
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-matrix-400 transition-colors duration-200">
                {integration.name}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {integration.description}
              </p>
              
              {/* Category Badge */}
              <div className="mt-4">
                <span className="inline-block px-3 py-1 bg-matrix-500/20 text-matrix-400 text-xs rounded-full border border-matrix-500/30">
                  {integration.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-matrix-500/10 to-clandestine-500/10 border border-matrix-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Integrate?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join the Drache Protocol ecosystem and leverage the power of our advanced integrations to build the future of digital legacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-matrix-600 hover:bg-matrix-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:shadow-matrix-500/25">
                Get Started
              </button>
              <button className="border border-matrix-500/50 hover:border-matrix-400 text-matrix-400 hover:text-matrix-300 px-8 py-3 rounded-lg font-medium transition-all duration-200 hover:bg-matrix-500/10">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
