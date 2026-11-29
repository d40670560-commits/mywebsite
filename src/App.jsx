import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// Generates a unique color theme and title based on the user's name
const generateArcaneData = (name) => {
  const cleanName = name.trim();
  let hash = 0;
  for (let i = 0; i < cleanName.length; i++) {
    hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
  }

  const themes = [
    { primary: '#00f3ff', secondary: '#bc13fe', title: 'NEON TECHNOMANCER', rune: '⚡◈✧' },
    { primary: '#ff0055', secondary: '#ffaa00', title: 'SOLAR CYBER-MAGE', rune: '🔥❖✦' },
    { primary: '#00ff88', secondary: '#0088ff', title: 'AETHERNET WEAVER', rune: '🌿💠✺' },
    { primary: '#d400ff', secondary: '#00ffcc', title: 'VOID ARCHITECT', rune: '🔮⬢✹' },
  ];

  const theme = themes[Math.abs(hash) % themes.length];
  const powerLevel = (Math.abs(hash) % 8999) + 1000;
  return { ...theme, powerLevel };
};

export default function App() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [arcaneData, setArcaneData] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  
  const cardRef = useRef(null);

  // Track scroll position for color-shifting background
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const current = window.scrollY / totalScroll;
        setScrollProgress(Math.min(Math.max(current, 0), 1));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSummon = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setArcaneData(generateArcaneData(name));
    setSubmittedName(name.trim().toUpperCase());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Android Touch & Mouse 3D Tilt
  const handleMove = (clientX, clientY) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;

    const tiltX = (0.5 - y) * 28; // Max 28deg tilt
    const tiltY = (x - 0.5) * 28;

    setTilt({
      x: tiltX,
      y: tiltY,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
  };

  // Dynamic background hue shift based on scroll
  const hueShift = Math.round(scrollProgress * 140);

  return (
    <div 
      className="cyber-universe"
      style={{
        '--primary': arcaneData ? arcaneData.primary : '#00f3ff',
        '--secondary': arcaneData ? arcaneData.secondary : '#bc13fe',
        filter: `hue-rotate(${hueShift}deg)`
      }}
    >
      {/* Floating Magical Embers */}
      <div className="particles">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="ember" style={{ '--i': i + 1 }} />
        ))}
      </div>

      {/* SECTION 1: SUMMONING PORTAL & 3D CARD */}
      <section className="hero-section">
        {!submittedName ? (
          <div className="portal-box">
            <div className="rune-ring"></div>
            <h1 className="cyber-title">AETHER//OS</h1>
            <p className="subtitle">ENTER YOUR IDENTITY TO AWAKEN YOUR SIGIL</p>
            <form onSubmit={handleSummon} className="input-group">
              <input
                type="text"
                placeholder="Type your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={18}
                required
              />
              <button type="submit" className="summon-btn">
                IGNITE SIGIL
              </button>
            </form>
          </div>
        ) : (
          <div className="showcase-container">
            <p className="hint-text">SWIPE OR DRAG CARD TO INSPECT 3D HOLOGRAM</p>
            
            {/* 3D Interactive Holo-Card */}
            <div
              ref={cardRef}
              className="holo-card"
              onTouchMove={handleTouchMove}
              onTouchEnd={resetTilt}
              onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
              onMouseLeave={resetTilt}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div 
                className="holo-glare"
                style={{
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.45), transparent 60%)`
                }}
              />
              <div className="card-header">
                <span className="rune-badge">{arcaneData.rune}</span>
                <span className="power-tag">PWR // {arcaneData.powerLevel}</span>
              </div>
              
              <div className="magic-circle-center">
                <div className="inner-glyph">{submittedName[0]}</div>
              </div>

              <div className="card-footer">
                <h2 className="user-name-display">{submittedName}</h2>
                <p className="arcane-class">{arcaneData.title}</p>
              </div>
            </div>

            <div className="scroll-indicator">
              <span>SCROLL DOWN TO SHIFT DIMENSION</span>
              <div className="arrow">↓</div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: SCROLL-TRIGGERED DIMENSION SHIFT */}
      {submittedName && (
        <section className="dimension-section">
          <div 
            className="glass-panel"
            style={{
              transform: `translateY(${(1 - scrollProgress) * 40}px) scale(${0.92 + scrollProgress * 0.08})`,
              opacity: Math.max(0.3, scrollProgress * 1.4)
            }}
          >
            <h3>DIMENSIONAL RESONANCE</h3>
            <p>
              Identity <strong>{submittedName}</strong> has been bound to the Cyber-Arcane grid. 
              Notice how the spectrum shifts as you travel deeper into the network.
            </p>
            <div className="stat-bars">
              <div className="stat">
                <span>CYBERNETIC SYNC</span>
                <div className="bar"><div className="fill" style={{ width: '92%' }}></div></div>
              </div>
              <div className="stat">
                <span>ARCANE MANA</span>
                <div className="bar"><div className="fill" style={{ width: '86%' }}></div></div>
              </div>
            </div>

            <button 
              className="reset-btn" 
              onClick={() => {
                setSubmittedName('');
                setName('');
              }}
            >
              FORGE NEW IDENTITY
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
