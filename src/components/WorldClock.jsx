import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import FlipClock from './FlipClock';
import './WorldClock.css';

const timezones = [
  { name: 'New York', tz: 'America/New_York', offset: -5 },
  { name: 'London', tz: 'Europe/London', offset: 0 },
  { name: 'Tokyo', tz: 'Asia/Tokyo', offset: 9 },
  { name: 'Sydney', tz: 'Australia/Sydney', offset: 11 },
  { name: 'Los Angeles', tz: 'America/Los_Angeles', offset: -8 },
  { name: 'Dubai', tz: 'Asia/Dubai', offset: 4 },
  { name: 'Singapore', tz: 'Asia/Singapore', offset: 8 },
  { name: 'Paris', tz: 'Europe/Paris', offset: 1 },
];

const WorldClock = ({ onClose }) => {
  const [times, setTimes] = useState({});
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setCurrentTime(now);
      
      const newTimes = {};
      timezones.forEach(({ name, tz }) => {
        try {
          const timeString = now.toLocaleTimeString('en-US', {
            timeZone: tz,
            hour12: true,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          });
          newTimes[name] = timeString;
        } catch (error) {
          newTimes[name] = '00:00:00 AM';
        }
      });
      setTimes(newTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  const parseTime = (timeString) => {
    if (!timeString) return { hours: 0, minutes: 0, seconds: 0, isPM: false };
    
    const parts = timeString.split(' ');
    const timeParts = parts[0].split(':');
    const isPM = parts[1] === 'PM';
    
    return {
      hours: parseInt(timeParts[0]) || 0,
      minutes: parseInt(timeParts[1]) || 0,
      seconds: parseInt(timeParts[2]) || 0,
      isPM
    };
  };

  return (
    <div className="world-clock">
      <div className="world-clock-header">
        <h1>World Clock</h1>
        <button className="close-world-clock" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      <div className="world-clock-grid">
        {timezones.map(({ name, tz }) => {
          const time = parseTime(times[name]);
          return (
            <div key={name} className="world-clock-card">
              <h3 className="city-name">{name}</h3>
              <div className="clock-display">
                <FlipClock 
                  minutes={time.hours} 
                  seconds={time.minutes}
                  showPeriod={true}
                  is12Hour={time.isPM}
                />
              </div>
              <div className="timezone-info">{tz}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorldClock;
