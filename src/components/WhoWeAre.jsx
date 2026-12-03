import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './WhoWeAre.css';

export default function WhoWeAre() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`who-section ${isRevealed ? 'is-revealed' : ''}`}
      aria-label="Who We Are"
    >
      <div className="who-container">
        <h2 className="who-headline reveal-mask">Who we are.</h2>

        <div className="who-copy">
          <p className="who-paragraph reveal-init reveal-delay-1">
            indiecode is a technology partner and engineering team based in Nashik, India, made up of more than 35 engineers, interface designers, and systems thinkers who care deeply about how business software performs under real-world pressure. Most growing companies do not slow down because they lack ambition—they stall because recruiting, managing, and retaining separate developers, automation specialists, cloud engineers, and tech leads is expensive and slow. Meanwhile, rigid off-the-shelf tools and disconnected spreadsheets quietly drain hours every week.
          </p>

          <p className="who-paragraph reveal-init reveal-delay-3">
            Through a Remote Technology Partnership, we act as your remotely operated external technology department—working directly with founders, operators, and leadership teams across custom software engineering, business automation, AI integration, cloud infrastructure, data reporting, and ongoing technical support. Unlike traditional agencies or fragmented freelancers that disappear after a handoff, we stay embedded in your roadmap. The senior engineers architecting your systems are the same team shipping improvements and supporting your operations every week.
          </p>

          <p className="who-paragraph reveal-init reveal-delay-5">
            Every engagement is built around clarity, speed, and long-term ownership. We map your operational bottlenecks before writing code, ship live progress every week so nothing feels like a surprise, and document everything cleanly. You keep 100% ownership of your repositories, cloud infrastructure, and intellectual property—backed by a dedicated engineering team invested in helping your business scale.
          </p>
        </div>
      </div>
    </section>
  );
}
