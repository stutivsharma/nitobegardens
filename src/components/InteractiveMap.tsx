import React, { useState, useRef, useEffect } from 'react';
import { NitobeRegion } from '../data/nitobeRegions';
import MapRegionOverlay from './MapRegionOverlay';
import InfoPopup from './InfoPopup';

interface InteractiveMapProps {
  regions: NitobeRegion[];
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ regions }) => {
  const [selectedRegion, setSelectedRegion] = useState<NitobeRegion | null>(null);
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0, offsetLeft: 0, offsetTop: 0 });
  const mapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const updateDimensions = () => {
      if (imgRef.current && mapRef.current) {
        const imgRect = imgRef.current.getBoundingClientRect();
        const containerRect = mapRef.current.getBoundingClientRect();
        setMapDimensions({
          width: imgRef.current.offsetWidth,
          height: imgRef.current.offsetHeight,
          offsetLeft: imgRect.left - containerRect.left,
          offsetTop: imgRect.top - containerRect.top
        });
      }
    };

    // Update dimensions on load and resize
    if (imgRef.current?.complete) {
      updateDimensions();
    }

    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleRegionClick = (region: NitobeRegion) => {
    setSelectedRegion(region);
  };

  const handleClosePopup = () => {
    setSelectedRegion(null);
  };

  return (
    <div style={{ width: '100%', maxWidth: '1680px', margin: '0 auto', padding: '20px' }}>
      <style>{`
        @keyframes rotateSlowly {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes pulseFlower {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }
        @keyframes fadeInOut {
          0%, 100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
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
      <div
        ref={mapRef}
        style={{
          position: 'relative',
          width: '100%',
          display: 'inline-block',
          backgroundImage: 'url(/paper.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          padding: '40px',
          minHeight: '840px'
        }}
      >
        <img
          ref={imgRef}
          src="/nitobe-map.svg"
          alt="Nitobe map"
          style={{
            width: '40%',
            height: 'auto',
            display: 'block',
            margin: '100px auto 0 auto'
          }}
          onLoad={() => {
            if (imgRef.current && mapRef.current) {
              const imgRect = imgRef.current.getBoundingClientRect();
              const containerRect = mapRef.current.getBoundingClientRect();
              setMapDimensions({
                width: imgRef.current.offsetWidth,
                height: imgRef.current.offsetHeight,
                offsetLeft: imgRect.left - containerRect.left,
                offsetTop: imgRect.top - containerRect.top
              });
            }
          }}
        />
        
        {mapDimensions.width > 0 && mapDimensions.height > 0 && (
          <div
            style={{
              position: 'absolute',
              left: `${mapDimensions.offsetLeft}px`,
              top: `${mapDimensions.offsetTop}px`,
              width: `${mapDimensions.width}px`,
              height: `${mapDimensions.height}px`,
              pointerEvents: 'none'
            }}
          >
            {regions.map((region) => (
              <MapRegionOverlay
                key={region.id}
                region={region}
                mapWidth={mapDimensions.width}
                mapHeight={mapDimensions.height}
                onClick={handleRegionClick}
              />
            ))}
          </div>
        )}
        
        {/* Click instruction text */}
        <div
          style={{
            position: 'absolute',
            top: '8%',
            right: '28%',
            pointerEvents: 'none',
            zIndex: 101,
            textAlign: 'center',
            animation: 'fadeInOut 3s ease-in-out infinite'
          }}
        >
          <div
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#2c5f2d',
              textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8), -1px -1px 2px rgba(255, 255, 255, 0.6)',
              padding: '10px 20px',
              backgroundColor: 'rgba(255, 249, 235, 0.85)',
              borderRadius: '12px',
              border: '2px solid #8b6f47',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
              animation: 'bounce 2s ease-in-out infinite'
            }}
          >
            ✨ Click on the map to explore ✨
          </div>
        </div>
        
        {/* Finger pointing image in top right corner */}
        <img
          src="/finger.png"
          alt="Pointing finger"
          style={{
            position: 'absolute',
            top: '10%',
            right: '5%',
            width: '450px',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 100
          }}
        />
        
        {/* Flowers in top left corner */}
        <img
          src="/flower.png"
          alt="Flowers"
          style={{
            position: 'absolute',
            top: '-5%',
            left: '-10%',
            width: '400px',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 100,
            animation: 'rotateSlowly 20s linear infinite'
          }}
        />
        
        {/* Flowers in top right area */}
        <img
          src="/flowers.png"
          alt="Flowers"
          style={{
            position: 'absolute',
            top: '35%',
            right: '-9%',
            width: '240px',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 100,
            rotate: '180deg',
            animation: 'pulseFlower 3s ease-in-out infinite'
          }}
        />
        
        {/* Flowers in bottom left area */}
        <img
          src="/flowers.png"
          alt="Flowers"
          style={{
            position: 'absolute',
            bottom: '15%',
            left: '-3%',
            width: '250px',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 100,
            rotate: '230deg',
            animation: 'pulseFlower 3s ease-in-out infinite 1s'
          }}
        />
        
        {/* Flower in bottom right corner */}
        <img
          src="/flower.png"
          alt="Flower"
          style={{
            position: 'absolute',
            bottom: '-10%',
            right: '-5%',
            width: '250px',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 100,
            animation: 'rotateSlowly 20s linear infinite reverse'
          }}
        />
        
        {/* Flower in top middle right */}
        <img
          src="/flower.png"
          alt="Flower"
          style={{
            position: 'absolute',
            top: '0%',
            right: '-10%',
            width: '200px',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 100,
            rotate: '10deg',
            animation: 'rotateSlowly 20s linear infinite'
          }}
        />
        
        {/* Scroll to continue indicator */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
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
      
      <InfoPopup region={selectedRegion} onClose={handleClosePopup} />
    </div>
  );
};

export default InteractiveMap;

