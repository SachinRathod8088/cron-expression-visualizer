import React, { useState, ChangeEvent } from 'react';

interface CronFields {
  seconds: string;
  minutes: string;
  hours: string;
  days: string;
  month: string;
  dayOfWeek: string;
}

const CronExpressionEvaluator: React.FC = () => {
  const [cronExpression, setCronExpression] = useState('');
  const [fields, setFields] = useState<CronFields>({
    seconds: '*',
    minutes: '*',
    hours: '*',
    days: '*',
    month: '*',
    dayOfWeek: '*',
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCronExpression(value);

    const parts = value.trim().split(/\s+/);

    if (parts.length !== 6) {
      setFields({
        seconds: '*',
        minutes: '*',
        hours: '*',
        days: '*',
        month: '*',
        dayOfWeek: '*',
      });
      return;
    }

    setFields({
      seconds: parts[0],
      minutes: parts[1],
      hours: parts[2],
      days: parts[3],
      month: parts[4],
      dayOfWeek: parts[5],
    });
  };

  const renderField = (label: string, value: string) => (
    <div className="cron-field">
      <strong>{label}:</strong> {value} {value !== '*' && '(active)'}
    </div>
  );

  return (
    <div className="cron-evaluator">
      <div className="cron-inputs">
        <label htmlFor="cronInput">Cron Expression</label>
        <input
          type="text"
          id="cronInput"
          value={cronExpression}
          onChange={handleInputChange}
          placeholder="e.g., 0 15 12 1 JAN MON"
        />
      </div>

      <div className="cron-fields-preview">
        <h4>Parsed Fields</h4>
        {renderField('Seconds', fields.seconds)}
        {renderField('Minutes', fields.minutes)}
        {renderField('Hours', fields.hours)}
        {renderField('Days', fields.days)}
        {renderField('Month', fields.month)}
        {renderField('Day of Week', fields.dayOfWeek)}
      </div>
    </div>
  );
};

export default CronExpressionEvaluator;
