import React from 'react';

interface GatesSectionProps {
  onReturnToMap?: () => void;
}

const GatesSection: React.FC<GatesSectionProps> = ({ onReturnToMap }) => {
  const handleStartAgain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          12% {
            transform: translate(150px, 120px) rotate(45deg);
          }
          25% {
            transform: translate(-120px, 280px) rotate(-30deg);
          }
          37% {
            transform: translate(180px, 450px) rotate(60deg);
          }
          50% {
            transform: translate(-150px, 600px) rotate(-45deg);
          }
          62% {
            transform: translate(140px, 750px) rotate(50deg);
          }
          75% {
            transform: translate(-100px, 900px) rotate(-35deg);
          }
          87% {
            transform: translate(80px, 1050px) rotate(25deg);
          }
          100% {
            transform: translate(-40px, 1200px) rotate(-15deg);
            opacity: 0.2;
          }
        }
      `}</style>
      {/* Drifting leaf - top left middle */}
      <img 
        src="/leaf.png" 
        alt="Drifting leaf" 
        style={{ 
          position: 'absolute', 
          top: '5%', 
          left: '30%', 
          width: '80px', 
          height: 'auto',
          pointerEvents: 'none',
          zIndex: 15,
          animation: 'leafDrift 15s ease-in-out infinite'
        }} 
      />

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
      
      {/* Bush - bottom right */}
      <img 
        src="/bush.png" 
        alt="Bush decoration" 
        style={{ 
          position: 'absolute', 
          bottom: '0%', 
          right: '0%', 
          width: '300px', 
          height: 'auto',
          objectFit: 'cover',
          pointerEvents: 'none',
          transform: 'scale(-1)',
          zIndex: 10
        }} 
      />

      {/* Nitobe Gates - center */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '40px',
        zIndex: 5
      }}>
        <img 
          src="/nitobe-gates.png" 
          alt="Nitobe Gates" 
          style={{ 
            width: '700px',
            height: 'auto',
            display: 'block'
          }} 
        />
        
        {/* Buttons */}
        <div style={{
          display: 'flex',
          gap: '20px',
          marginTop: '20px'
        }}>
          <button
            onClick={onReturnToMap}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              color: '#ffffff',
              backgroundColor: '#7a9e65',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontFamily: 'Yuji Syuku, serif',
              transition: 'background-color 0.3s',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#8ab072';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#7a9e65';
            }}
          >
            Return to Map
          </button>
          
          <button
            onClick={handleStartAgain}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              color: '#7a9e65',
              backgroundColor: 'transparent',
              border: '2px solid #7a9e65',
              borderRadius: '8px',
              cursor: 'pointer',
              fontFamily: 'Yuji Syuku, serif',
              transition: 'all 0.3s',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#7a9e65';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#7a9e65';
            }}
          >
            Start Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default GatesSection;

