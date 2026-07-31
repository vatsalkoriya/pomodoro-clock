import React from 'react';
import './FlipClock.css';

const FlipClock = ({ minutes, seconds, isLiveClock }) => {
  if (isLiveClock) {
    // Live clock mode - show hours and minutes in 12-hour format
    let hours = minutes;
    const mins = seconds;
    const isPM = hours >= 12;
    
    if (hours > 12) hours -= 12;
    if (hours === 0) hours = 12;

    return (
      <div className="flip-clock live-clock">
        <div className="live-clock-card">
          <div className="period-badge">{isPM ? 'PM' : 'AM'}</div>
          <div className="live-time-display">{String(hours).padStart(2, '0')}</div>
        </div>
        <div className="live-clock-card">
          <div className="live-time-display">{String(mins).padStart(2, '0')}</div>
        </div>
      </div>
    );
  }

  // Timer mode - same large card style
  return (
    <div className="flip-clock live-clock">
      <div className="live-clock-card">
        <div className="live-time-display">{String(minutes).padStart(2, '0')}</div>
      </div>
      <div className="live-clock-card">
        <div className="live-time-display">{String(seconds).padStart(2, '0')}</div>
      </div>
    </div>
  );
};

export default FlipClock;
