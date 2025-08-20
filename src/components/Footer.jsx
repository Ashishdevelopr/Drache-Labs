import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Protocol': [
      { name: 'System Protocol', href: '#system-protocol' },
      { name: 'White Paper', href: '#white-paper' },
      { name: 'Roadmap', href: '#roadmap' },
      { name: 'GitHub', href: '#github' },
    ],
    'Resources': [
      { name: 'GitBook', href: '#gitbook' },
      { name: 'Documentation', href: '#docs' },
      { name: 'API Reference', href: '#api' },
      { name: 'Support', href: '#support' },
    ],
    'Community': [
      { name: 'Discord', href: '#discord' },
      { name: 'Twitter', href: '#twitter' },
      { name: 'Telegram', href: '#telegram' },
      { name: 'Blog', href: '#blog' },
    ],
    'Legal': [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Cookie Policy', href: '#cookies' },
    ]
  };

  return (
    <footer className="relative bg-black/80 border-t border-matrix-500/20">
      {/* Risk Disclaimer */}
      <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border-b border-red-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-400 font-semibold text-sm">
              IMPORTANT RISK DISCLAIMER: HIGHLY SPECULATIVE – PROCEED AT YOUR OWN RISK
            </span>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/framerusercontent.com/imgs/DLabsLogo.png" 
                alt="Drache Labs Logo" 
                className="w-12 h-12 object-contain"
              />
              <div className="terminal-text text-3xl font-bold text-white">
                DRACHE LABS
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              At the heart of Drache Protocol pulses The Core Matrix—a proprietary lattice fusing Uploaded-Intelligence agents and Digital-Legacy Twins on Solana.
            </p>
            <div className="flex space-x-4">
              <button className="bg-matrix-600 hover:bg-matrix-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:shadow-matrix-500/25">
                Launch Terminal
              </button>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-matrix-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-matrix-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Drache Protocol. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <div className="w-2 h-2 bg-matrix-400 rounded-full"></div>
                <span>Powered by Solana</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <div className="w-2 h-2 bg-matrix-400 rounded-full"></div>
                <span>AI-Powered</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Matrix Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
