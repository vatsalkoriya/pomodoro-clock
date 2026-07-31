import React, { useState } from 'react';
import { X } from 'lucide-react';
import './TimerSettings.css';

const TimerSettings = ({ onClose, onSave, currentSettings }) => {
  const [settings, setSettings] = useState({
    pomodoro: currentSettings.pomodoro / 60,
    shortBreak: currentSettings.shortBreak / 60,
    longBreak: currentSettings.longBreak / 60
  });

  const handleChange = (type, value) => {
    const numValue = parseInt(value) || 0;
    if (numValue >= 1 && numValue <= 120) {
      setSettings({ ...settings, [type]: numValue });
    }
  };

  const handleSave = () => {
    onSave({
      pomodoro: settings.pomodoro * 60,
      shortBreak: settings.shortBreak * 60,
      longBreak: settings.longBreak * 60
    });
    onClose();
  };

  return (
    <div className="timer-settings-overlay" onClick={onClose}>
      <div className="timer-settings-modal" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Timer Settings</h2>
          <button className="close-settings" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="settings-content">
          <div className="setting-group">
            <label>Pomodoro Duration</label>
            <div className="input-group">
              <input
                type="number"
                min="1"
                max="120"
                value={settings.pomodoro}
                onChange={(e) => handleChange('pomodoro', e.target.value)}
              />
              <span className="unit">minutes</span>
            </div>
          </div>

          <div className="setting-group">
            <label>Short Break</label>
            <div className="input-group">
              <input
                type="number"
                min="1"
                max="120"
                value={settings.shortBreak}
                onChange={(e) => handleChange('shortBreak', e.target.value)}
              />
              <span className="unit">minutes</span>
            </div>
          </div>

          <div className="setting-group">
            <label>Long Break</label>
            <div className="input-group">
              <input
                type="number"
                min="1"
                max="120"
                value={settings.longBreak}
                onChange={(e) => handleChange('longBreak', e.target.value)}
              />
              <span className="unit">minutes</span>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Save Settings</button>
        </div>
      </div>
    </div>
  );
};

export default TimerSettings;
