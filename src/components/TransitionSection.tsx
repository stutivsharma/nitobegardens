import React from 'react';

const TransitionSection: React.FC = () => {
  return (
    <div style={{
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
        @keyframes leafDrift {
          0% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 1;
          }
          10% {
            transform: translate(300px, 80px) rotate(90deg) scale(1.1);
          }
          20% {
            transform: translate(400px, 200px) rotate(180deg) scale(1);
          }
          30% {
            transform: translate(300px, 350px) rotate(270deg) scale(0.9);
          }
          40% {
            transform: translate(100px, 450px) rotate(360deg) scale(1);
          }
          50% {
            transform: translate(-100px, 550px) rotate(450deg) scale(1.1);
          }
          60% {
            transform: translate(-200px, 700px) rotate(540deg) scale(1);
          }
          70% {
            transform: translate(0px, 850px) rotate(630deg) scale(0.95);
          }
          80% {
            transform: translate(200px, 950px) rotate(700deg) scale(1);
          }
          90% {
            transform: translate(350px, 1050px) rotate(750deg) scale(1.05);
          }
          100% {
            transform: translate(450px, 1150px) rotate(780deg) scale(1);
            opacity: 1;
          }
        }
      `}</style>
      {/* Text description - top center */}
      <div style={{
        position: 'absolute',
        top: '12%',
        left: '40%',
        transform: 'translateX(-50%)',
        maxWidth: '700px',
        zIndex: 15,
        padding: '0 20px'
      }}>
        <p style={{
          fontSize: '20px',
          color: '#7a9e65',
          margin: 0,
          lineHeight: '1.7',
          textAlign: 'left'
        }}>
          From prehistoric Shinto sacred sites, to the philosophy of wabi-sabi, to carefully tended Buddhist spaces of contemplation, the Japanese tradition of gardening carries the weight of centuries of culture. The practice strongly adheres to a rich philosophy of maintaining the integrity of the natural landscape and embracing the shifting cycles of time and seasons.
        </p>
      </div>

      {/* Drifting leaf - top left */}
      <img 
        src="/leaf.png" 
        alt="Drifting leaf" 
        style={{ 
          position: 'absolute', 
          top: '5%', 
          left: '20%', 
          width: '80px', 
          height: 'auto',
          pointerEvents: 'none',
          zIndex: 20,
          animation: 'leafDrift 18s ease-in-out infinite',
          transformOrigin: 'center center'
        }} 
      />

      {/* Bush - top left */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          top: '0%', 
          left: '-15%', 
          width: '500px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          zIndex: 10
        }} 
      />
      
      {/* Bush - top right */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          top: '0%', 
          right: '0%', 
          width: '400px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          transform: 'scaleX(-1)',
          zIndex: 10
        }} 
      />
      
      {/* Lotus - bottom left */}
      <img 
        src="/lotus.png" 
        alt="Lotus decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '0%', 
          left: '3%', 
          width: '1500px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          zIndex: 10
        }} 
      />
      
      {/* Finger - top right */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '20%',
        zIndex: 10
      }}>
        <img 
          src="/finger.png" 
          alt="Pointing finger" 
          style={{ 
            width: '300px', 
            height: 'auto',
            pointerEvents: 'none',
            display: 'block'
          }} 
        />
        
        {/* "Click to begin" button */}
        <button
          onClick={() => {
            const pathwaySection = document.querySelector('div[data-section="pathway"]');
            pathwaySection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          style={{
            position: 'absolute',
            bottom: '5%',
            left: '-150px',
            padding: '12px 24px',
            fontSize: '16px',
            color: '#ffffff',
            backgroundColor: '#7a9e65',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontFamily: 'Yuji Syuku, serif',
            transition: 'background-color 0.3s',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#8ab072';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#7a9e65';
          }}
        >
          Click to begin
        </button>
      </div>
    </div>
  );
};

export default TransitionSection;

