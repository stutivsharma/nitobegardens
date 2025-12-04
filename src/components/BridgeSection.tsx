import React from 'react';

const BridgeSection: React.FC = () => {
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
        @keyframes fadeInText {
          from {
            opacity: 0;
            transform: translateY(20px);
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
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: '5%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 15
      }}>
        <h2 style={{
          fontSize: '32px',
          color: '#7a9e65',
          margin: 0,
          textAlign: 'center',
          fontWeight: 'normal'
        }}>
          from Nitobe's garden curator
        </h2>
      </div>

      {/* Bush - top left */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          top: '0%', 
          left: '0%', 
          width: '300px', 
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
          width: '300px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          transform: 'scaleX(-1)',
          zIndex: 10
        }} 
      />
      
      {/* Bush - bottom left */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '0%', 
          left: '0%', 
          width: '300px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          transform: 'scaleY(-1)',
          zIndex: 10
        }} 
      />
      
      {/* Lotus - bottom right */}
      <img 
        src="/lotus.png" 
        alt="Lotus decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '0%', 
          right: '0%', 
          width: '1000px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          zIndex: 10
        }} 
      />

      {/* Text quote - top left area */}
      <div style={{
        position: 'absolute',
        top: '25%',
        left: '15%',
        maxWidth: '350px',
        zIndex: 15,
        animation: 'fadeInText 1.5s ease-out forwards',
        opacity: 0
      }}>
        <p style={{
          fontSize: '18px',
          color: '#7a9e65',
          margin: 0,
          lineHeight: '1.6',
          fontStyle: 'italic'
        }}>
          "Nitobe is a memorial garden, and we do not alter the design because it represents someone's original work. Inevitably, in gardening, we must occasionally replace plants. Some changes occur, but I always strive to preserve the original design and maintain the atmosphere of the initial project."
        </p>
      </div>

      {/* Text quote - top right area */}
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '20%',
        maxWidth: '300px',
        zIndex: 15,
        animation: 'fadeInText 1.5s ease-out forwards 0.5s',
        opacity: 0
      }}>
        <p style={{
          fontSize: '18px',
          color: '#7a9e65',
          margin: 10,
          lineHeight: '1.6',
          fontStyle: 'italic',
          textAlign: 'right'
        }}>
          "In Western gardens, people tend to focus on colour and shape, whereas Japanese gardens follow the nature."
        </p>
      </div>

      {/* Text quote - bottom right area */}
      <div style={{
        position: 'absolute',
        bottom: '35%',
        right: '5%',
        maxWidth: '400px',
        zIndex: 15,
        animation: 'fadeInText 1.5s ease-out forwards 1s',
        opacity: 0
      }}>
        <p style={{
          fontSize: '18px',
          color: '#7a9e65',
          margin: 0,
          lineHeight: '1.6',
          fontStyle: 'italic',
          textAlign: 'right'
        }}>
          "People come to Japanese gardens seeking peace and calm, so we try to understand what creates those feelings."
        </p>
      </div>

      {/* Center content - bridge with man on top */}
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 5
      }}>
        {/* Bridge */}
        <img 
          src="/bridge.png" 
          alt="Bridge" 
          style={{ 
            width: '600px',
            height: 'auto',
            display: 'block'
          }} 
        />
        
        {/* Man on top of bridge */}
        <img 
          src="/man.png" 
          alt="Man" 
          style={{ 
            position: 'absolute',
            width: '250px',
            height: 'auto',
            top: '-70%',
            left: '30%',
            transform: 'translateX(-50%)',
            zIndex: 6
          }} 
        />
      </div>

      {/* Scroll to continue indicator */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 20,
        animation: 'scrollBounce 2s ease-in-out infinite'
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
    </div>
  );
};

export default BridgeSection;

