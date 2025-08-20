import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'System Protocol', href: '#system-protocol' },
    { name: 'White Paper', href: '#white-paper' },
    { name: 'GitHub', href: '#github' },
    { name: 'GitBook', href: '#gitbook' },
    { name: 'Roadmap', href: '#roadmap' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/80 backdrop-blur-md border-b border-matrix-500/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-8xl mx-auto px-2 sm:px-6 lg:px-8 my-2">
        {/* Main Header Bar */}
        <div className="mt-6 mb-6 bg-gray-900/95 backdrop-blur-md border border-gray-400/30 rounded-full px-4 py-2 shadow-2xl">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center space-x-1">
              <img 
                src="/framerusercontent.com/imgs/DLabsLogo.png" 
                alt="Drache Labs Logo" 
                className="w-12 h-12 object-contain"
              />
              <div className="header-logo text-xl font-bold text-white tracking-wide">
                DRACHE LABS
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="nav-link text-white hover:text-gray-400 transition-colors duration-300 font-medium text-sm tracking-wide"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Coordinates Display with Lottie Eye Animation */}
            <div className="hidden lg:flex items-center space-x-3">
              <span className="coordinates-display text-white text-sm">79°58'39.2"S</span>
              {/* Lottie Eye Animation */}
              <div className="w-8 h-8 flex items-center justify-center">
                <iframe 
                  src="https://lottie.host/embed/55940c50-811a-4c68-8e0d-2777363813ab/7znWJ3bM9l.json" 
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    zoom: 1,
                    borderRadius: '0px',
                    transformOrigin: 'top center'
                  }}
                  loading="lazy" 
                  fetchpriority="auto" 
                  referrerpolicy="no-referrer" 
                  sandbox="allow-same-origin allow-scripts allow-downloads allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-presentation allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                  title="Blinking Eye Animation"
                />
              </div>
              <span className="coordinates-display text-white text-sm">81°57'32.2"W</span>
            </div>

            {/* Launch Terminal Button */}
            <div className="hidden md:block">
              <button className="launch-button text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/40 hover:scale-105">
                Launch Terminal
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-gray-400 transition-colors duration-200"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-matrix-500/20 mt-4 rounded-lg">
            <div className="px-4 pt-4 pb-4 space-y-3">
              {/* Mobile Logo */}
              <div className="flex items-center justify-center space-x-3 py-3 border-b border-matrix-500/20">
                <img 
                  src="/framerusercontent.com/imgs/DLabsLogo.png" 
                  alt="Drache Labs Logo" 
                  className="w-8 h-8 object-contain"
                />
                <div className="header-logo text-xl font-bold text-white">
                  DRACHE LABS
                </div>
              </div>
              
              {/* Mobile Coordinates with Lottie Eye Animation */}
              <div className="flex items-center justify-center space-x-3 py-3 border-b border-matrix-500/20">
                <span className="coordinates-display text-white text-sm">79°58'39.2"S</span>
                <div className="w-6 h-6 flex items-center justify-center">
                  <iframe 
                    src="https://lottie.host/embed/55940c50-811a-4c68-8e0d-2777363813ab/7znWJ3bM9l.json" 
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 'none',
                      zoom: 1,
                      borderRadius: '0px',
                      transformOrigin: 'top center'
                    }}
                    loading="lazy" 
                    fetchpriority="auto" 
                    referrerpolicy="no-referrer" 
                    sandbox="allow-same-origin allow-scripts allow-downloads allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-presentation allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                    title="Blinking Eye Animation"
                  />
                </div>
                <span className="coordinates-display text-white text-sm">81°57'32.2"W</span>
              </div>
              
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-white hover:text-gray-400 transition-colors duration-200 font-medium text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4">
                <button className="w-full launch-button text-white px-6 py-3 rounded-full font-medium">
                  Launch Terminal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
