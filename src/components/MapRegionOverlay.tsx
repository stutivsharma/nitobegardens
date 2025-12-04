import React from 'react';
import { NitobeRegion } from '../data/nitobeRegions';

interface MapRegionOverlayProps {
  region: NitobeRegion;
  mapWidth: number;
  mapHeight: number;
  onClick: (region: NitobeRegion) => void;
}

const MapRegionOverlay: React.FC<MapRegionOverlayProps> = ({
  region,
  mapWidth,
  mapHeight,
  onClick
}) => {
  const left = region.xRange[0] * mapWidth;
  const top = region.yRange[0] * mapHeight;
  const width = (region.xRange[1] - region.xRange[0]) * mapWidth;
  const height = (region.yRange[1] - region.yRange[0]) * mapHeight;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        height: `${height}px`,
        cursor: 'pointer',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        transition: 'background-color 0.2s',
        border: '2px solid transparent',
        borderRadius: '4px',
        pointerEvents: 'auto'
      }}
      onClick={() => onClick(region)}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.1)';
        e.currentTarget.style.borderColor = 'rgba(0, 123, 255, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0)';
        e.currentTarget.style.borderColor = 'transparent';
      }}
      title={region.name}
    />
  );
};

export default MapRegionOverlay;



