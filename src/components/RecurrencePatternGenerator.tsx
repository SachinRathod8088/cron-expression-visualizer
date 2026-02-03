import React, { useState, ChangeEvent } from 'react';

type PatternType = 'daily' | 'weekly' | 'monthly';

interface DaysSelection {
  monday: boolean;
  tuesday: boolean;
  wednesday: boolean;
  thursday: boolean;
  friday: boolean;
  saturday: boolean;
  sunday: boolean;
}

const RecurrencePatternGenerator: React.FC = () => {
  const [pattern, setPattern] = useState<PatternType>('weekly');
  const [time, setTime] = useState('13:00');
  const [dayOfMonth, setDayOfMonth] = useState(17);
  const [days, setDays] = useState<DaysSelection>({
    monday: true,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
    sunday: false,
  });

  const handlePatternChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPattern(e.target.value as PatternType);
  };

  const handleTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
  };

  const handleDayChange = (day: keyof DaysSelection) => {
    setDays(prev => ({ ...prev, [day]: !prev[day] }));
  };

  const handleDateChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setDayOfMonth(Number(e.target.value));
  };

  const getOrdinalSuffix = (day: number): string => {
    if (day >= 11 && day <= 13) return 'th';
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };

  const generateDescription = () => {
    if (pattern === 'daily') {
      return `Runs every day at ${time}.`;
    }

    if (pattern === 'weekly') {
      const selectedDays = Object.keys(days).filter(
        d => days[d as keyof DaysSelection]
      );

      if (selectedDays.length === 0) {
        return `Runs every week at ${time}.`;
      }

      const formattedDays = selectedDays
        .map(d => d.charAt(0).toUpperCase() + d.slice(1))
        .join(', ');

      return `Runs every week on ${formattedDays} at ${time}.`;
    }

    return `Runs every month on the ${dayOfMonth}${getOrdinalSuffix(dayOfMonth)} day at ${time}.`;
  };

  return (
    <div className="recurrence-form">
      <div className="form-group">
        <label>Recurrence Pattern</label>
        <select value={pattern} onChange={handlePatternChange}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="form-group">
        <label>Time</label>
        <input type="time" value={time} onChange={handleTimeChange} />
      </div>

      {pattern === 'weekly' && (
        <div className="form-group">
          <label>Days of Week</label>
          {Object.keys(days).map(day => (
            <label key={day}>
              <input
                type="checkbox"
                checked={days[day as keyof DaysSelection]}
                onChange={() => handleDayChange(day as keyof DaysSelection)}
              />
              {day.charAt(0).toUpperCase() + day.slice(1)}
            </label>
          ))}
        </div>
      )}

      {pattern === 'monthly' && (
        <div className="form-group">
          <label>Day of Month</label>
          <select value={dayOfMonth} onChange={handleDateChange}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
        </div>
      )}

      <div className="description">
        <h3>Generated Description:</h3>
        <p>{generateDescription()}</p>
      </div>
    </div>
  );
};

export default RecurrencePatternGenerator;
