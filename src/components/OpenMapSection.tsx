import { forwardRef } from 'react';

const OpenMapSection = forwardRef<HTMLDivElement>((_props, ref) => {
  return (
    <div 
      ref={ref}
      style={{
        width: '100%',
        height: '100vh',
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

      {/* Open map - center filling space */}
      <div style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 5
      }}>
        <img 
          src="/openMap.png" 
          alt="Open map" 
          onError={(e) => {
            console.log('Failed to load openMap.png - please add this file to the public folder');
            e.currentTarget.style.display = 'none';
          }}
          style={{ 
            maxWidth: '120%',
            maxHeight: '120%',
            width: '80%',
            height: 'auto',
            objectFit: 'contain'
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
});

OpenMapSection.displayName = 'OpenMapSection';

export default OpenMapSection;

