import React, { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Feedbacks.css';

const STORAGE_KEY = 'indiecode_feedback_notes_v3';

const initialEntries = [
  {
    id: 'note-1',
    author: 'Rohan Malhotra',
    date: '2 days ago',
    text: 'Worked with their team on an internal billing tool earlier this year. Communication stayed direct and they actually stuck around after launch.'
  },
  {
    id: 'note-2',
    author: 'Siddharth Kulkarni',
    date: 'Nov 19',
    text: 'Moved our Pune plant dispatch off shared Excel sheets in about 5 weeks. Supervisors are using the portal every day without needing hand-holding.'
  },
  {
    id: 'note-3',
    author: 'Karan Sharma',
    date: 'Nov 14',
    text: 'Do you guys work on ongoing partnerships for automation and tech support, or only new software builds?',
    reply: {
      author: 'Pranav · indiecode',
      text: 'Both—most partners start with a technical assessment and stay on an ongoing engineering & support retainer.'
    }
  },
  {
    id: 'note-4',
    author: 'Ananya Deshmukh',
    date: 'Nov 8',
    text: 'Having one team handle our internal portals, cloud uptime, and weekly automations saved us from hiring three separate roles.'
  },
  {
    id: 'note-5',
    author: 'Aditya Nair',
    date: 'Oct 29',
    text: 'Roughly how soon can your team start after the assessment call?',
    reply: {
      author: 'Pranav · indiecode',
      text: 'Usually within 5–7 days once we align on your roadmap and monthly capacity.'
    }
  }
];

function loadSavedEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialEntries;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialEntries;
  } catch {
    return initialEntries;
  }
}

export default function Feedbacks() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.08 });
  const [entries, setEntries] = useState(loadSavedEntries);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedMsg) {
      setError('Please enter your name and a note or question.');
      return;
    }

    const newEntry = {
      id: `note-${Date.now()}`,
      author: trimmedName,
      date: 'Just now',
      text: trimmedMsg
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    setName('');
    setMessage('');
    setError('');

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <section
      id="feedbacks"
      ref={sectionRef}
      className={`feedbacks-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Feedbacks so far"
    >
      <div className="feedbacks-container">
        <header className="feedbacks-header">
          <h2 className="feedbacks-title reveal-mask">
            Leave feedback, a thought, or ask us a question.
          </h2>
        </header>

        {/* Minimal Inline Composer */}
        <form onSubmit={handleSubmit} className="feedback-composer reveal-init reveal-delay-1" noValidate>
          <div className="feedback-composer-row">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className="feedback-input-name"
              maxLength={60}
            />
            <button type="submit" className="feedback-post-btn">
              Post
            </button>
          </div>
          <textarea
            placeholder="Share feedback, a thought, or ask a question..."
            rows={2}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError('');
            }}
            className="feedback-input-msg"
            maxLength={500}
          />
          {error && <p className="feedback-error" role="alert">{error}</p>}
        </form>

        {/* Open Thread */}
        <div className="feedback-thread" role="list">
          {entries.map((item, idx) => (
            <article
              key={item.id}
              className="feedback-entry"
              style={{ '--i': idx }}
              role="listitem"
            >
              <div className="feedback-entry-meta">
                <span className="feedback-entry-author">{item.author}</span>
                <span className="feedback-entry-dot" aria-hidden="true">·</span>
                <span className="feedback-entry-date">{item.date}</span>
              </div>
              <p className="feedback-entry-text">{item.text}</p>

              {item.reply && (
                <div className="feedback-reply">
                  <span className="feedback-reply-author">{item.reply.author}</span>
                  <p className="feedback-reply-text">{item.reply.text}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
