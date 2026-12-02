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
            indiecode is a software engineering and product design studio based in Nashik, India, made up of more than 35 engineers, interface designers, and systems thinkers who care deeply about how software looks, feels, and holds up under real-world pressure. We started with a straightforward conviction: most businesses do not fail because they lack ambition—they slow down because their tools were never built for the way they actually work. Off-the-shelf software forces teams into rigid templates, while fragmented spreadsheets and disconnected utilities quietly drain hours every single week.
          </p>

          <p className="who-paragraph reveal-init reveal-delay-3">
            We partner directly with founders, operators, and growing enterprises to design and engineer custom web applications, internal operations platforms, SaaS products, and automated workflows from the ground up. Unlike traditional agencies that insulate clients behind layers of account managers, bloated timelines, and outsourced contractors, we keep our collaboration tight and transparent. The people architecting your database, crafting your screens, and writing your application logic are the same people sitting in the room with you from the first discovery call through final deployment.
          </p>

          <p className="who-paragraph reveal-init reveal-delay-5">
            Every engagement is built around clarity, speed, and long-term ownership. We map out your workflows before writing code, share clickable designs early so nothing feels like a surprise, and ship live staging builds every week so your team can test real progress hands-on. When your product goes live, you receive clean, well-documented source code, full cloud and repository ownership, and a dedicated engineering partner ready to help you iterate as your business grows.
          </p>
        </div>
      </div>
    </section>
  );
}
