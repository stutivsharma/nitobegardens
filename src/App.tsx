import React, { useRef, useEffect, useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import TransitionSection from './components/TransitionSection';
import PathwaySection from './components/PathwaySection';
import OpenMapSection from './components/OpenMapSection';
import BridgeSection from './components/BridgeSection';
import GatesSection from './components/GatesSection';
import InteractiveMap from './components/InteractiveMap';
import { nitobeRegions } from './data/nitobeRegions';
import './App.css';

const App: React.FC = () => {
  const openMapRef = useRef<HTMLDivElement>(null);
  const interactiveMapRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    // Auto-play music when component mounts (with user interaction)
    const playMusic = () => {
      if (audioRef.current) {
        audioRef.current.play().catch((error) => {
          console.log('Auto-play prevented. User interaction required.', error);
        });
        setIsMusicPlaying(true);
      }
    };

    // Try to play after a small delay or on first user interaction
    document.addEventListener('click', playMusic, { once: true });
    
    return () => {
      document.removeEventListener('click', playMusic);
    };
  }, []);

  const handleScrollToOpenMap = () => {
    openMapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReturnToMap = () => {
    interactiveMapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <div className="App">
      {/* Background music */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        style={{ display: 'none' }}
      >
        <source src="/sakura-music.mp3" type="audio/mpeg" />
        <source src="/sakura-music.ogg" type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {/* Music toggle button */}
      <button
        onClick={toggleMusic}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: '#7a9e65',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          color: '#ffffff',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          transition: 'background-color 0.3s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#8ab072';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#7a9e65';
        }}
        title={isMusicPlaying ? 'Pause music' : 'Play music'}
      >
        {isMusicPlaying ? '⏸' : '♪'}
      </button>

      <WelcomeScreen />
      <TransitionSection />
      <PathwaySection onScrollToNext={handleScrollToOpenMap} />
      <OpenMapSection ref={openMapRef} />
      <header style={{ textAlign: 'center', padding: '20px', backgroundColor: '#ffffff' }}>
        <h1 style={{ margin: 0, fontSize: '32px', color: '#7a9e65' }}>
          Nitobe Interactive Map
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#7a9e65', fontSize: '16px' }}>
          Click on the highlighted regions to learn more
        </p>
      </header>
      <main ref={interactiveMapRef} style={{ padding: '20px 0' }}>
        <InteractiveMap regions={nitobeRegions} />
      </main>
      <BridgeSection />
      <GatesSection onReturnToMap={handleReturnToMap} />
    </div>
  );
};

export default App;

