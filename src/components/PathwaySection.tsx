import React, { useState, useEffect, useRef } from 'react';

interface PathwaySectionProps {
  onScrollToNext?: () => void;
}

const PathwaySection: React.FC<PathwaySectionProps> = ({ onScrollToNext }) => {
  const [isWalking, setIsWalking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handlePathClick = () => {
    setIsWalking(true);
  };

  const handleScrollClick = () => {
    if (isWalking && onScrollToNext) {
      onScrollToNext();
    }
  };

  return (
    <div 
      ref={sectionRef}
      data-section="pathway"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        backgroundColor: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
      <style>{`
        @keyframes scrollPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.8;
          }
        }
        @keyframes scrollZoomIn {
          from {
            transform: translateY(0) scale(1);
          }
          to {
            transform: translateY(120px) scale(2.2);
          }
        }
        @keyframes pathMoveDown {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(200px);
            opacity: 0;
          }
        }
        @keyframes bushMoveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-150%);
          }
        }
        @keyframes bushMoveRight {
          from {
            transform: scaleX(-1) translateX(0);
          }
          to {
            transform: scaleX(-1) translateX(-150%);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scrollBounce {
          0%, 100% {
            opacity: 0.5;
            transform: translateX(-50%) translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateX(-50%) translateY(10px);
          }
        }
      `}</style>
      
      {/* Bush - top left */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          top: '0%', 
          left: '0%', 
          width: '400px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          opacity: isVisible ? 1 : 0,
          animation: isWalking 
            ? 'bushMoveLeft 3s ease-in-out forwards' 
            : isVisible 
            ? 'fadeInUp 1s ease-out forwards' 
            : 'none'
        }} 
      />
      
      {/* Bush - top right */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          top: '0%', 
          right: '-5%', 
          width: '400px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          opacity: isVisible ? 1 : 0,
          animation: isWalking 
            ? 'bushMoveRight 3s ease-in-out forwards' 
            : isVisible 
            ? 'fadeInUp 1s ease-out forwards 0.2s' 
            : 'none'
        }} 
      />
      
      {/* Left bottom text */}
      {!isWalking && (
        <div style={{
          position: 'absolute',
          left: '15%',
          bottom: '20%',
          maxWidth: '250px',
          zIndex: 10,
          opacity: isVisible ? 1 : 0,
          animation: isVisible ? 'fadeInUp 1s ease-out forwards 0.4s' : 'none'
        }}>
          <p style={{
            fontSize: '20px',
            color: '#7a9e65',
            margin: 0,
            textAlign: 'left',
            lineHeight: '1.5'
          }}>
            this path leads to a serene tour of Nitobe Gardens. click the rocks to walk the path
          </p>
        </div>
      )}
      
      {/* Message after clicking path */}
      {isWalking && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          maxWidth: '400px',
          zIndex: 20,
          animation: 'fadeIn 2s ease-in forwards',
          animationDelay: '2s',
          opacity: 0
        }}>
          <p style={{
            fontSize: '24px',
            color: '#7a9e65',
            margin: 0,
            textAlign: 'center',
            lineHeight: '1.5'
          }}>
            Click the scroll to open a map of Nitobe Gardens
          </p>
        </div>
      )}

      {/* Center content */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        zIndex: 10,
        position: 'relative',
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? 'fadeInUp 1s ease-out forwards 0.6s' : 'none'
      }}>
        
        {/* Scroll container */}
        <div style={{
          position: 'relative',
          display: 'inline-block'
        }}>
          
          <img 
            src="/closed-scroll.png" 
            alt="Closed scroll"
            onClick={handleScrollClick}
            style={{ 
              width: '300px', 
              height: 'auto',
              display: 'block',
              cursor: isWalking ? 'pointer' : 'pointer',
              animation: isWalking 
                ? 'scrollZoomIn 3s ease-in-out forwards'
                : 'scrollPulse 2s ease-in-out infinite',
              transformOrigin: 'center center'
            }} 
          />
        </div>
        
        {/* Rock path */}
        <img 
          src="/rock-path.png" 
          alt="Rock path"
          onClick={handlePathClick}
          style={{ 
            width: '600px', 
            height: 'auto',
            display: 'block',
            cursor: 'pointer',
            animation: isWalking ? 'pathMoveDown 3s ease-in-out forwards' : 'none',
            transformOrigin: 'center center'
          }} 
        />
      </div>

      {/* Scroll to continue indicator */}
      {!isWalking && (
        <div style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 20,
          opacity: isVisible ? 1 : 0,
          animation: isVisible ? 'scrollBounce 2s ease-in-out infinite' : 'none'
        }}>
          <p style={{
            fontSize: '16px',
            color: '#7a9e65',
            margin: '0 0 8px 0',
            fontStyle: 'italic'
          }}>
            Scroll to continue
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

export default PathwaySection;
