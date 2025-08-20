import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    // Simulate video loading time
    const timer = setTimeout(() => {
      setIsVideoLoaded(true);
      setShowLoader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section className="relative min-h-screen overflow-hidden">
        {/* Matrix Fall Animation from Top */}
        <div className="absolute inset-0 z-0">
          <div className="matrix-fall-container">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="matrix-character"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              >
                {String.fromCharCode(0x30A0 + Math.random() * 96)}
              </div>
            ))}
          </div>
        </div>

        {/* Spline 3D Animation Container */}
        <div className="absolute inset-0 z-0">
          <div className="framer-1i4bb9z-container" data-framer-name="GLB" name="GLB" style={{ transform: 'rotate(180deg)' }}>
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <script type="module" src="https://unpkg.com/@spline-tool/viewer@1.9.72/build/spline-viewer.js"></script>
              <spline-viewer 
                url="https://prod.spline.design/n-vJLjwECWZxbszH/scene.splinecode"
                class="spline-viewer-interactive"
                style={{ cursor: 'grab' }}
              ></spline-viewer>
            </div>
          </div>
        </div>

        {/* Logo Blink Loader */}
        {showLoader && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <img 
                  src="/framerusercontent.com/imgs/DLabsLogo.png" 
                  alt="Drache Labs Logo" 
                  className="w-24 h-24 object-contain animate-pulse"
                />
                <div className="terminal-text text-6xl font-bold text-white animate-pulse">
                  DRACHE
                </div>
              </div>
              <div className="text-matrix-400 text-xl animate-pulse">
                Loading Matrix...
              </div>
            </div>
          </div>
        )}

        {/* Content appears after video loads */}
        {isVideoLoaded && (
          <div className="relative z-10 flex items-center justify-center min-h-screen">
            {/* Content will be added here when needed */}
          </div>
        )}
      </section>

      {/* Branding Ticker */}
      <section className="relative bg-black py-8 overflow-hidden">
        <div className="ticker-container">
          <div className="ticker-track">
            {/* First set of brands */}
            <div className="ticker-item">
              <span className="text-gray-400 text-lg font-medium">NIA</span>
            </div>
            <div className="ticker-item">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-red-800 to-pink-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-medium">aura</span>
                </div>
                <span className="text-white text-lg font-bold">Aura</span>
              </div>
            </div>
            <div className="ticker-item">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-black border border-gray-600 rounded flex items-center justify-center">
                  <span className="text-white text-lg font-bold">n</span>
                </div>
                <span className="text-white text-lg font-medium">Neiry</span>
              </div>
            </div>
            
            {/* Duplicate set for seamless loop */}
            <div className="ticker-item">
              <span className="text-gray-400 text-lg font-medium">NIA</span>
            </div>
            <div className="ticker-item">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-red-800 to-pink-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-medium">aura</span>
                </div>
                <span className="text-white text-lg font-bold">Aura</span>
              </div>
            </div>
            <div className="ticker-item">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-black border border-gray-600 rounded flex items-center justify-center">
                  <span className="text-white text-lg font-bold">n</span>
                </div>
                <span className="text-white text-lg font-medium">Neiry</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
