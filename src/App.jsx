import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Play, Pause, RotateCcw, Maximize, Clock, Settings } from 'lucide-react';
import FlipClock from './components/FlipClock';
import Sidebar from './components/Sidebar';
import WorldClock from './components/WorldClock';
import TimezoneSelector from './components/TimezoneSelector';
import TimerSettings from './components/TimerSettings';
import './App.css';

const DEFAULT_POMODORO = 25 * 60;
const DEFAULT_SHORT_BREAK = 5 * 60;
const DEFAULT_LONG_BREAK = 15 * 60;

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [time, setTime] = useState(DEFAULT_POMODORO);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('pomodoro');
  const [focusMode, setFocusMode] = useState(false);
  const [showWorldClock, setShowWorldClock] = useState(false);
  const [showTimezoneSelector, setShowTimezoneSelector] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedTimezone, setSelectedTimezone] = useState('local');
  const [liveTime, setLiveTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [timerSettings, setTimerSettings] = useState({
    pomodoro: DEFAULT_POMODORO,
    shortBreak: DEFAULT_SHORT_BREAK,
    longBreak: DEFAULT_LONG_BREAK
  });
  const intervalRef = useRef(null);
  const liveClockRef = useRef(null);

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime(t => {
          if (t <= 1) {
            setIsRunning(false);
            playNotificationSound();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, time]);

  useEffect(() => {
    const updateLiveTime = () => {
      const now = new Date();
      let hours, minutes, seconds;

      if (selectedTimezone === 'local') {
        hours = now.getHours();
        minutes = now.getMinutes();
        seconds = now.getSeconds();
      } else if (selectedTimezone === 'india') {
        const indiaTime = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour12: false });
        const timeParts = indiaTime.split(', ')[1].split(':');
        hours = parseInt(timeParts[0]);
        minutes = parseInt(timeParts[1]);
        seconds = parseInt(timeParts[2]);
      }

      setLiveTime({ hours, minutes, seconds });
    };

    updateLiveTime();
    liveClockRef.current = setInterval(updateLiveTime, 1000);

    return () => {
      if (liveClockRef.current) clearInterval(liveClockRef.current);
    };
  }, [selectedTimezone]);

  const playNotificationSound = () => {
    const audio = new Audio('/sounds/bell.mp3');
    audio.play().catch(() => {});
  };

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    switch (mode) {
      case 'pomodoro':
        setTime(timerSettings.pomodoro);
        break;
      case 'short':
        setTime(timerSettings.shortBreak);
        break;
      case 'long':
        setTime(timerSettings.longBreak);
        break;
    }
  };

  const changeMode = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    if (newMode !== 'live') {
      switch (newMode) {
        case 'pomodoro':
          setTime(timerSettings.pomodoro);
          break;
        case 'short':
          setTime(timerSettings.shortBreak);
          break;
        case 'long':
          setTime(timerSettings.longBreak);
          break;
      }
    }
  };

  const handleSaveSettings = (newSettings) => {
    setTimerSettings(newSettings);
    // Update current time if we're in that mode
    if (!isRunning) {
      switch (mode) {
        case 'pomodoro':
          setTime(newSettings.pomodoro);
          break;
        case 'short':
          setTime(newSettings.shortBreak);
          break;
        case 'long':
          setTime(newSettings.longBreak);
          break;
      }
    }
  };

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const handleTimezoneSelect = (tz) => {
    setSelectedTimezone(tz);
    setShowTimezoneSelector(false);
  };

  return (
    <div className="app">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {showSettings && (
        <TimerSettings
          onClose={() => setShowSettings(false)}
          onSave={handleSaveSettings}
          currentSettings={timerSettings}
        />
      )}

      {showWorldClock ? (
        <WorldClock onClose={() => setShowWorldClock(false)} />
      ) : showTimezoneSelector ? (
        <TimezoneSelector 
          onClose={() => setShowTimezoneSelector(false)}
          onSelect={handleTimezoneSelect}
          currentTimezone={selectedTimezone}
        />
      ) : (
        <div className={`main-content ${focusMode ? 'focus-mode' : ''}`}>
          {!focusMode && (
            <header className="header">
              <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
                <Menu size={24} />
              </button>
              <h1 className="app-title">PomodoroFlipClock</h1>
              <div className="header-actions">
                <button className="focus-btn" onClick={() => setShowSettings(true)} title="Timer Settings">
                  <Settings size={24} />
                </button>
                <button className="focus-btn" onClick={() => setShowWorldClock(true)} title="World Clock">
                  <Clock size={24} />
                </button>
                <button className="focus-btn" onClick={() => setFocusMode(true)} title="Focus Mode">
                  <Maximize size={24} />
                </button>
              </div>
            </header>
          )}

          <div className="timer-container">
            {!focusMode && (
              <div className="mode-selector">
                <button 
                  className={mode === 'pomodoro' ? 'active' : ''} 
                  onClick={() => changeMode('pomodoro')}
                >
                  Pomodoro
                </button>
                <button 
                  className={mode === 'short' ? 'active' : ''} 
                  onClick={() => changeMode('short')}
                >
                  Short Break
                </button>
                <button 
                  className={mode === 'long' ? 'active' : ''} 
                  onClick={() => changeMode('long')}
                >
                  Long Break
                </button>
                <button 
                  className={mode === 'live' ? 'active' : ''} 
                  onClick={() => changeMode('live')}
                >
                  Live Clock
                </button>
              </div>
            )}

            {mode === 'live' ? (
              <>
                <div className="timezone-label" onClick={() => setShowTimezoneSelector(true)}>
                  {selectedTimezone === 'local' ? 'Local Time' : 'India (IST)'}
                  <span className="change-tz">Click to change</span>
                </div>
                <FlipClock 
                  minutes={liveTime.hours} 
                  seconds={liveTime.minutes}
                  isLiveClock={true}
                />
              </>
            ) : (
              <FlipClock minutes={minutes} seconds={seconds} />
            )}

            {!focusMode && mode !== 'live' && (
              <div className="controls">
                <button className="control-btn" onClick={toggleTimer}>
                  {isRunning ? <Pause size={28} /> : <Play size={28} />}
                </button>
                <button className="control-btn" onClick={resetTimer}>
                  <RotateCcw size={28} />
                </button>
              </div>
            )}

            {focusMode && (
              <button className="exit-focus" onClick={() => setFocusMode(false)}>
                <X size={20} /> Exit Focus
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
