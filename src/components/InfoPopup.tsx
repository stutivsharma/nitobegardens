import React from 'react';
import { NitobeRegion } from '../data/nitobeRegions';

interface InfoPopupProps {
  region: NitobeRegion | null;
  onClose: () => void;
}

const InfoPopup: React.FC<InfoPopupProps> = ({ region, onClose }) => {
  if (!region) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        cursor: 'pointer'
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '90vh',
          overflow: 'auto',
          cursor: 'default',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#7a9e65' }}>{region.name}</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '0',
              width: '30px',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              transition: 'background-color 0.2s',
              color: '#7a9e65'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f0f0f0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            ×
          </button>
        </div>
        
        <div style={{ marginBottom: '16px' }}>
          <img
            src={`/${region.img}`}
            alt={region.name}
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: '4px',
              display: 'block'
            }}
          />
        </div>
        
        <p style={{ margin: 0, fontSize: '16px', lineHeight: '1.5', color: '#7a9e65' }}>
          {region.description}
        </p>
      </div>
    </div>
  );
};

export default InfoPopup;

