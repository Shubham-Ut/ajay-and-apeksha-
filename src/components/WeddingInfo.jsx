import React, { useEffect, useMemo, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { CornerFlourishPair, LaurelBrackets } from './decorations/FloralOrnaments';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function getTimeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: diff === 0 };
}

function formatIcsTimestamp(isoString) {
  return new Date(isoString).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export default function WeddingInfo() {
  const { ceremony, couple, venue } = weddingData;
  const [remaining, setRemaining] = useState(() => getTimeRemaining(ceremony.dateIso));

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(getTimeRemaining(ceremony.dateIso));
    }, 1000);
    return () => clearInterval(interval);
  }, [ceremony.dateIso]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(ceremony.calendarYear, ceremony.calendarMonthIndex, 1);
    const totalDays = new Date(ceremony.calendarYear, ceremony.calendarMonthIndex + 1, 0).getDate();
    // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells = [];
    for (let i = 0; i < startOffset; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= totalDays; day += 1) {
      cells.push(day);
    }
    return cells;
  }, [ceremony.calendarYear, ceremony.calendarMonthIndex]);

  const handleAddToCalendar = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ajay & Apeksha Wedding//EN',
      'BEGIN:VEVENT',
      `UID:ajay-apeksha-20261228@wedding-invite`,
      `DTSTAMP:${formatIcsTimestamp(new Date().toISOString())}`,
      `DTSTART:${formatIcsTimestamp(ceremony.dateIso)}`,
      `DTEND:${formatIcsTimestamp(ceremony.endDateIso)}`,
      `SUMMARY:Wedding of ${couple.groomFull} & ${couple.brideFull}`,
      `DESCRIPTION:With joyful hearts, the Utekar and More families invite you to celebrate the wedding ceremony of ${couple.groomFull} and ${couple.brideFull}. Muhurtham: ${ceremony.muhurthamTime} PM.`,
      `LOCATION:${venue.fullAddress}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ajay-Apeksha-Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="wedding-info" className="section-block wedding-info-section" aria-label="Wedding Info">
      <CornerFlourishPair />

      <h2 className="section-heading reveal-section">{ceremony.weddingInfoTitle}</h2>
      <p className="wedding-subtitle reveal-section">{ceremony.weddingInfoSubtitle}</p>

      <div className="reveal-section">
        <div className="time-day-row">
          <span>{ceremony.muhurthamTime}</span>
          <span>{ceremony.dayOfWeek}</span>
        </div>

        <LaurelBrackets>
          <div className="date-center-box">
            <span className="date-big-day">{ceremony.dayNumber}</span>
            <span className="date-vertical-line" aria-hidden="true" />
            <div className="date-month-year">
              <span>{ceremony.monthName}</span>
              <span>{ceremony.year}</span>
            </div>
          </div>
        </LaurelBrackets>
      </div>

      <div className="countdown-block reveal-section" aria-live="polite">
        <p className="countdown-label">COUNTDOWN</p>
        {remaining.isPast ? (
          <p className="countdown-readout">The Wedding Day Has Arrived!</p>
        ) : (
          <p className="countdown-readout">
            {remaining.days} {remaining.days === 1 ? 'day' : 'days'} {remaining.hours}{' '}
            {remaining.hours === 1 ? 'hour' : 'hours'} {remaining.minutes} min {remaining.seconds} sec
          </p>
        )}
      </div>

      <div className="calendar-card reveal-section" aria-label="December 2026 Calendar">
        <h3 className="calendar-month-heading">{ceremony.monthTitle}</h3>

        <div className="calendar-weekdays" aria-hidden="true">
          {WEEKDAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>

        <div className="calendar-days-grid">
          {calendarCells.map((day, idx) => {
            if (day === null) {
              return <span key={`empty-${idx}`} className="calendar-day-cell" aria-hidden="true" />;
            }
            const isWeddingDay = day === ceremony.highlightDay;
            return (
              <span
                key={day}
                className={`calendar-day-cell ${isWeddingDay ? 'is-wedding-day' : ''}`}
                aria-label={isWeddingDay ? `${day} December 2026 — Wedding Day` : String(day)}
              >
                {isWeddingDay && (
                  <span className="calendar-heart-bg" aria-hidden="true">
                    <svg viewBox="0 0 36 34" width="32" height="30">
                      <path
                        d="M18 31.5C18 31.5 3 21.8 3 11.4C3 6.2 7 2.2 12 2.2C15 2.2 17.2 3.8 18 5.6C18.8 3.8 21 2.2 24 2.2C29 2.2 33 6.2 33 11.4C33 21.8 18 31.5 18 31.5Z"
                        fill="#f5e3be"
                      />
                    </svg>
                  </span>
                )}
                <span className="calendar-day-number">{day}</span>
              </span>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="add-calendar-btn reveal-section"
        onClick={handleAddToCalendar}
      >
        <CalendarPlus size={16} />
        <span>Add to Calendar</span>
      </button>
    </section>
  );
}
