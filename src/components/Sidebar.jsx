import React, { useState } from 'react';
import { X, Music, Volume2, Info } from 'lucide-react';
import './Sidebar.css';

const musicTracks = [
  { id: 1, name: 'Lofi Hip Hop Radio', youtubeId: 'jfKfPfyJRdk', thumbnail: 'https://img.youtube.com/vi/jfKfPfyJRdk/mqdefault.jpg' },
  { id: 2, name: 'Chill Jazz Beats', youtubeId: 'Dx5qFachd3A', thumbnail: 'https://img.youtube.com/vi/Dx5qFachd3A/mqdefault.jpg' },
  { id: 3, name: 'Relaxing Study Music', youtubeId: '5qap5aO4i9A', thumbnail: 'https://img.youtube.com/vi/5qap5aO4i9A/mqdefault.jpg' },
  { id: 4, name: 'Japanese Lofi', youtubeId: 'DWcJFNfaw9c', thumbnail: 'https://img.youtube.com/vi/DWcJFNfaw9c/mqdefault.jpg' }
];

const ambientSounds = [
  { id: 1, name: 'Rain Sound', youtubeId: 'mPZkdNFkNps', icon: '🌧️', thumbnail: 'https://img.youtube.com/vi/mPZkdNFkNps/mqdefault.jpg' },
  { id: 2, name: 'Library Ambiance', youtubeId: 'kHnYsn7ącA', icon: '📚', thumbnail: 'https://img.youtube.com/vi/kHnYsn7ącA/mqdefault.jpg' },
  { id: 3, name: 'Japanese Garden', youtubeId: '1ZYbU82GVz4', icon: '🎋', thumbnail: 'https://img.youtube.com/vi/1ZYbU82GVz4/mqdefault.jpg' },
  { id: 4, name: 'Coffee Shop', youtubeId: 'gaGltwHXfBE', icon: '☕', thumbnail: 'https://img.youtube.com/vi/gaGltwHXfBE/mqdefault.jpg' },
  { id: 5, name: 'Ocean Waves', youtubeId: 'bn9F19Hi1Lk', icon: '🌊', thumbnail: 'https://img.youtube.com/vi/bn9F19Hi1Lk/mqdefault.jpg' }
];

const Sidebar = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('music');
  const [playingVideo, setPlayingVideo] = useState(null);

  const playVideo = (videoId) => {
    setPlayingVideo(videoId);
  };

  const stopVideo = () => {
    setPlayingVideo(null);
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="sidebar-tabs">
          <button 
            className={activeTab === 'music' ? 'active' : ''} 
            onClick={() => setActiveTab('music')}
          >
            <Music size={20} />
            Music
          </button>
          <button 
            className={activeTab === 'sounds' ? 'active' : ''} 
            onClick={() => setActiveTab('sounds')}
          >
            <Volume2 size={20} />
            Sounds
          </button>
          <button 
            className={activeTab === 'about' ? 'active' : ''} 
            onClick={() => setActiveTab('about')}
          >
            <Info size={20} />
            About
          </button>
        </div>

        <div className="sidebar-content">
          {activeTab === 'music' && (
            <div className="music-list">
              <h3>Lofi Music</h3>
              <p className="section-desc">Focus with curated lofi beats</p>
              
              {playingVideo && musicTracks.find(t => t.youtubeId === playingVideo) && (
                <div className="video-player">
                  <div className="video-header">
                    <span>Now Playing</span>
                    <button className="stop-btn" onClick={stopVideo}>
                      <X size={18} />
                    </button>
                  </div>
                  <iframe
                    width="100%"
                    height="200"
                    src={`https://www.youtube.com/embed/${playingVideo}?autoplay=1&controls=1`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              {musicTracks.map(track => (
                <div 
                  key={track.id} 
                  className={`music-item ${playingVideo === track.youtubeId ? 'playing' : ''}`}
                  onClick={() => playVideo(track.youtubeId)}
                >
                  <img src={track.thumbnail} alt={track.name} className="track-thumbnail" />
                  <span className="track-name">{track.name}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sounds' && (
            <div className="sounds-list">
              <h3>Ambient Sounds</h3>
              <p className="section-desc">Layer sounds for your perfect ambiance</p>
              
              {playingVideo && ambientSounds.find(s => s.youtubeId === playingVideo) && (
                <div className="video-player">
                  <div className="video-header">
                    <span>Now Playing</span>
                    <button className="stop-btn" onClick={stopVideo}>
                      <X size={18} />
                    </button>
                  </div>
                  <iframe
                    width="100%"
                    height="200"
                    src={`https://www.youtube.com/embed/${playingVideo}?autoplay=1&controls=1`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              {ambientSounds.map(sound => (
                <div 
                  key={sound.id} 
                  className={`sound-item ${playingVideo === sound.youtubeId ? 'playing' : ''}`}
                  onClick={() => playVideo(sound.youtubeId)}
                >
                  <img src={sound.thumbnail} alt={sound.name} className="sound-thumbnail" />
                  <div className="sound-info">
                    <span className="sound-icon">{sound.icon}</span>
                    <span className="sound-name">{sound.name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="about-section">
              <h3>About</h3>
              
              <div className="about-card">
                <h4>PomodoroFlipClock</h4>
                <p>
                  A minimal productivity companion that combines the timeless Pomodoro 
                  technique with aesthetic flip clock design and carefully curated lofi 
                  soundscapes. Built for deep focus and mindful work sessions.
                </p>
              </div>

              <div className="about-card">
                <h4>Developer</h4>
                <p className="dev-name">Vatsal Koriya</p>
                <p className="dev-role">Full Stack Developer</p>
                <p className="dev-desc">
                  Building beautiful, functional web experiences with attention to 
                  detail and user experience. Passionate about creating tools that 
                  enhance productivity and bring joy to daily workflows.
                </p>
                
                <div className="social-links">
                  <a href="https://github.com/vatsalkoriya" target="_blank" rel="noopener noreferrer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                  <a href="https://twitter.com/vatsalkoriya" target="_blank" rel="noopener noreferrer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                    Twitter
                  </a>
                  <a href="https://linkedin.com/in/vatsalkoriya" target="_blank" rel="noopener noreferrer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="about-card">
                <h4>Features</h4>
                <ul className="feature-list">
                  <li>✨ Minimal black & white aesthetic</li>
                  <li>⏱️ Customizable Pomodoro timers</li>
                  <li>🎯 Focus mode for distraction-free work</li>
                  <li>🎵 YouTube lofi music streams</li>
                  <li>🌧️ Ambient sound streams</li>
                  <li>🌍 World clock with timezone selector</li>
                  <li>📱 Progressive Web App (works offline)</li>
                  <li>🔔 Session completion notifications</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;
