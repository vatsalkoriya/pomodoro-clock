import React from 'react';
import { X } from 'lucide-react';
import './TimezoneSelector.css';

const timezones = [
  { id: 'local', name: 'Local Time', description: 'Your system timezone' },
  { id: 'india', name: 'India (IST)', description: 'Indian Standard Time (UTC+5:30)' }
];

const TimezoneSelector = ({ onClose, onSelect, currentTimezone }) => {
  return (
    <div className="timezone-selector">
      <div className="timezone-header">
        <h1>Select Timezone</h1>
        <button className="close-timezone" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      <div className="timezone-grid">
        {timezones.map(tz => (
          <div
            key={tz.id}
            className={`timezone-card ${currentTimezone === tz.id ? 'selected' : ''}`}
            onClick={() => onSelect(tz.id)}
          >
            <h3>{tz.name}</h3>
            <p>{tz.description}</p>
            {currentTimezone === tz.id && (
              <div className="selected-badge">Current</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimezoneSelector;
