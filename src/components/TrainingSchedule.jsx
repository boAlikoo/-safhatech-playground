import { useState } from 'react';
import { dayNames, formatRange, formatTime, weekOrder, weeklyHours } from '../utils/openingHours.js';

export function Status({ status, compact = false }) {
  return (
    <span className="opening-status">
      <span className={status.isOpen ? 'status-dot is-open' : 'status-dot'} aria-hidden="true" />
      {status.isOpen ? (compact ? 'Open now' : 'Open until ' + formatTime(status.closes)) : 'Closed now'}
    </span>
  );
}

// The master's weekly schedule: weekly hours, a day picker and that day's sessions,
// with the session running right now highlighted. Times are in the venue's time zone.
export default function TrainingSchedule({ schedule, status, timezone, label }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const day = selectedDay ?? status.today;
  const hours = schedule[day];
  const carryover = day === status.today && status.day !== day && status.session;

  return (
    <section id="schedule" className="section schedule-section" aria-labelledby="schedule-title">
      <div className="shell schedule-grid">
        <div className="schedule-intro reveal">
          {label}
          <h2 id="schedule-title">Sessions <span>&amp;</span> hours</h2>
          <p className="subdued">Pick a day to see what is on. All times are in Beirut time ({timezone}).</p>
          <p className="schedule-status"><Status status={status} /></p>
          <dl className="weekly-hours">
            {weeklyHours(schedule).map((group) => (
              <div key={group.id}><dt>{group.label}</dt><dd>{group.text}</dd></div>
            ))}
          </dl>
        </div>

        <div className="schedule-board reveal">
          <div className="day-picker" role="group" aria-label="Choose a schedule day">
            {weekOrder.map((index) => (
              <button key={index} type="button" aria-pressed={day === index}
                aria-label={dayNames[index] + (index === status.today ? ', today' : '')}
                onClick={() => setSelectedDay(index)}>
                {dayNames[index].slice(0, 3)}
                {index === status.today && <span className="today-dot" aria-hidden="true" />}
              </button>
            ))}
          </div>
          <div className="day-heading" aria-live="polite">
            <h3>{dayNames[day]}</h3>
            {day === status.today && <span className="today-label">Today</span>}
            {hours && <span className="day-hours">{formatRange(hours.opens, hours.closes)}</span>}
          </div>
          <div className="session-list" key={day}>
            {carryover && (
              <div className="session-row is-active">
                <span className="session-time">{formatRange(carryover.start, carryover.end)}</span>
                <div><h4>{carryover.name} <span className="live-label">On now</span></h4><p>Continues from {dayNames[status.day]}.</p></div>
              </div>
            )}
            {!hours ? (
              <div className="session-row"><span className="session-time">Closed</span><div><h4>Closed all day</h4></div></div>
            ) : !hours.sessions?.length ? (
              <div className="session-row"><span className="session-time">{formatRange(hours.opens, hours.closes)}</span><div><h4>Open play</h4></div></div>
            ) : hours.sessions.map((session, index) => {
              const active = status.day === day && status.session?.id === session.id;
              return (
                <div key={session.id} className={'session-row' + (active ? ' is-active' : '')} style={{ '--i': index }}>
                  <span className="session-time">{formatRange(session.start, session.end)}</span>
                  <div>
                    <h4>{session.name} {active && <span className="live-label">On now</span>}</h4>
                    {session.description && <p>{session.description}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
