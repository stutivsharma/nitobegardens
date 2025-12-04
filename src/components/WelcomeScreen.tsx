import React, { useState, useEffect, useRef } from 'react';

const WelcomeScreen: React.FC = () => {
  const [displayedText, setDisplayedText] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const sectionHeight = rect.height;
        
        // Calculate how much of the section has been scrolled through
        const scrolled = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + sectionHeight)));
        setScrollProgress(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const lines = [
    "Hi.",
    "",
    "You may not see clearly at first",
    "",
    "I am still water",
    "",
    "And drifting leaves.",
    "",
    "I have been here longer than your memory reaches.",
    "",
    "But you're here now.",
    "",
    "So let us begin slowly.",
    "",
    "Let the first leaf fall."
  ];

  useEffect(() => {
    if (currentLineIndex < lines.length) {
      const currentLine = lines[currentLineIndex];
      
      if (currentCharIndex < currentLine.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(prev => {
            const newText = [...prev];
            if (newText[currentLineIndex]) {
              newText[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
            } else {
              newText[currentLineIndex] = currentLine[0];
            }
            return newText;
          });
          setCurrentCharIndex(currentCharIndex + 1);
        }, 50); // Typing speed: 50ms per character

        return () => clearTimeout(timeout);
      } else {
        // Move to next line after a pause
        const timeout = setTimeout(() => {
          setCurrentLineIndex(currentLineIndex + 1);
          setCurrentCharIndex(0);
        }, 800); // Pause between lines

        return () => clearTimeout(timeout);
      }
    } else if (!animationComplete) {
      // Animation is complete
      setTimeout(() => setAnimationComplete(true), 1000);
    }
  }, [currentLineIndex, currentCharIndex, animationComplete]);

  return (
    <div 
      ref={sectionRef}
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: '80px',
        padding: '40px 20px',
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
      {/* Nitobe gates background - centered */}
      <img 
        src="/nitobe-gates.png" 
        alt="Nitobe Gates background" 
        style={{ 
          position: 'absolute', 
          top: '35%', 
          left: '50%', 
          transform: `translate(-50%, -50%) scale(${0.8 + scrollProgress * 0.2})`,
          width: '900px', 
          height: 'auto',
          opacity: 0.03,
          pointerEvents: 'none',
          zIndex: 1,
          transition: 'transform 0.3s ease-out'
        }} 
      />

      {/* Decorative lotus images around the content */}
     
     
      <img 
        src="/lotus3.svg" 
        alt="Lotus decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '20%', 
          left: '-5%', 
          width: '330px', 
          height: 'auto',
          opacity: Math.min(scrollProgress * 0.7, 0.7),
          pointerEvents: 'none',
          transform: `scaleX(-1) translateX(${(1 - scrollProgress) * -50}px)`,
          transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
        }} 
      />
      <img 
        src="/lotus4.svg" 
        alt="Lotus decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '15%', 
          right: '0%', 
          width: '390px', 
          height: 'auto',
          opacity: Math.min(scrollProgress * 0.7, 0.7),
          pointerEvents: 'none',
          transform: `scaleX(-1) translateX(${(1 - scrollProgress) * 50}px)`,
          transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
        }} 
      />
      <img 
        src="/lotus.png" 
        alt="Lotus decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '0%', 
          left: '50%', 
          transform: `translateX(-50%) translateY(${(1 - scrollProgress) * 100}px)`,
          width: '1200px', 
          height: 'auto',
          opacity: Math.min(scrollProgress * 0.6, 0.6),
          pointerEvents: 'none',
          transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
        }} 
      />

      <h1 style={{
        fontSize: '48px',
        color: '#7a9e65',
        marginBottom: '40px',
        textAlign: 'center',
        fontWeight: 'normal',
        zIndex: 10,
        position: 'relative',
        opacity: Math.max(0.3, scrollProgress),
        transform: `translateY(${(1 - scrollProgress) * 30}px)`,
        transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
      }}>
        Nitobe Memorial Garden
      </h1>

      {/* Typewriter text */}
      <div style={{
        maxWidth: '600px',
        width: '100%',
        textAlign: 'center',
        zIndex: 10,
        position: 'relative',
        opacity: Math.max(0.3, scrollProgress),
        transform: `translateY(${(1 - scrollProgress) * 30}px)`,
        transition: 'transform 0.3s ease-out, opacity 0.3s ease-out'
      }}>
        {displayedText.map((line, index) => (
          <p key={index} style={{
            fontSize: '20px',
            color: '#7a9e65',
            margin: '8px 0',
            minHeight: '28px',
            lineHeight: '1.4'
          }}>
            {line}
            {index === currentLineIndex && currentCharIndex < lines[currentLineIndex].length && (
              <span style={{ opacity: 0.7 }}>|</span>
            )}
          </p>
        ))}
      </div>

      {/* Scroll indicator */}
      {animationComplete && (
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
          animation: 'pulse 2s ease-in-out infinite'
        }}>
          <style>{`
            @keyframes pulse {
              0%, 100% {
                opacity: 0.4;
                transform: translateX(-50%) translateY(0);
              }
              50% {
                opacity: 1;
                transform: translateX(-50%) translateY(10px);
              }
            }
          `}</style>
          <p style={{
            fontSize: '16px',
            color: '#7a9e65',
            margin: '0 0 10px 0'
          }}>
            Scroll to explore
          </p>
          <div style={{
            fontSize: '24px',
            color: '#7a9e65'
          }}>
            ↓
          </div>
        </div>
      )}
    </div>
  );
};

export default WelcomeScreen;

