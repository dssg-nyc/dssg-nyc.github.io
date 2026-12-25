import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { APPLY_URL } from './grantPath';
import { GrantBlueprintRoute, NeonScene } from './GrantHomeMotion';

const phases = [
  { title: 'Scope one deliverable', text: 'Agree on the problem, the intended users, and what can be done in 48 hours.' },
  { title: 'Build and test', text: 'Work with volunteer data scientists and engineers. Give feedback on the tool while it’s being built.' },
  { title: 'Hand it over', text: 'Your organization owns what we build. We’ll show your staff how to use it.' },
];

const examples = [
  'A dashboard for your next funder report.',
  'An intake workflow that cuts out duplicate entry.',
  'A tool to track who your program serves.',
];

const faqs = [
  ['Is this technology grant cash?', 'No. It is up to $5,000 in pro bono services.'],
  ['Does it pay for software or computers, like other technology grants for nonprofits?', 'No. The grant doesn’t pay for software or computers. It is volunteer time to build one tool.'],
  ['Who can apply?', 'U.S. 501(c)(3) public charities and fiscally sponsored projects.'],
  ['What does in-kind mean?', 'You receive services instead of money.'],
  ['Is there a cost?', 'No. The cost to your nonprofit is $0.'],
  ['What do we get?', 'One dashboard, data workflow or AI tool your team can keep, built in a 48-hour volunteer engagement.'],
];

function GrantHome() {
  const phaseList = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const elements = phaseList.current?.querySelectorAll('li');
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.add('grant-phase-in-view');
          observer.unobserve(target);
        }
      }
    }, { threshold: 0.35 });
    elements?.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="home" className="grant-page">
      <Seo title="Nonprofit Technology Grant: Data & AI Tools | NYC-DSSG" description="A technology grant for U.S. nonprofits: up to $5,000 in pro bono services, not cash. We build one dashboard, data workflow or AI tool with your team." type="website" name="Data Diplomats for Nonprofits" />
      <Helmet><link rel="canonical" href="https://www.nyc-dssg.org/" /></Helmet>
      <section className="grant-hero" aria-labelledby="grant-title">
        <NeonScene />
        <div className="grant-shell grant-lead">
          <p className="grant-kicker">Nonprofit technology grant</p>
          <h1 id="grant-title">Build the <em>data tools</em> your nonprofit needs</h1>
          <p className="grant-lede">Selected nonprofits receive up to $5,000 in pro bono engineering and data science services. In one 48-hour engagement, volunteers work with you to build a dashboard, workflow, or AI tool your organization can keep.</p>
          <div className="grant-actions">
            <a className="grant-button" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply for the grant <span aria-hidden="true">→</span></a>
            <Link className="grant-text-link" to="/past-projects">See past projects <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="grant-shell grant-section grant-gives" aria-labelledby="grant-gives">
        <h2 id="grant-gives">What this tech grant gives your nonprofit</h2>
        <div className="grant-facts">
          <div><strong>Up to $5,000</strong><span>In pro bono services, not cash</span></div>
          <div><strong>48 hours</strong><span>Entire volunteer engagement</span></div>
          <div><strong>$0</strong><span>Cost to grantees for services</span></div>
          <div><strong>One tool</strong><span>Your organization owns it</span></div>
        </div>
      </section>
      <section className="grant-shell grant-section grant-build" aria-labelledby="grant-build">
        <h2 id="grant-build">What we can build with your nonprofit</h2>
        <ul className="grant-phases">
          {examples.map((example) => <li key={example}><p>{example}</p></li>)}
        </ul>
        <Link className="grant-text-link" to="/past-projects">See past projects <span aria-hidden="true">↗</span></Link>
      </section>
      <section className="grant-shell grant-section grant-blueprint" aria-labelledby="grant-how">
        <p className="grant-kicker">From scope to handoff</p>
        <h2 id="grant-how">What happens in 48 hours</h2>
        <p>We review applications before the volunteer engagement begins. The 48 hours cover the pro bono work, not how long it takes to hear back.</p>
        <GrantBlueprintRoute />
        <ol className="grant-phases" ref={phaseList}>
          {phases.map(({ title, text }, i) => <li key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>
      <section className="grant-shell grant-section grant-eligibility" aria-labelledby="grant-eligible">
        <p className="grant-kicker">Founded in New York City · Open nationwide</p>
        <h2 id="grant-eligible">Who can apply</h2>
        <p>U.S. 501(c)(3) public charities and fiscally sponsored projects. Bring one concrete problem.</p>
      </section>
      <section className="grant-shell grant-section grant-apply-steps" aria-labelledby="grant-apply">
        <h2 id="grant-apply">How to apply</h2>
        <p>Tell us about one task that takes too much time, such as gathering numbers for a funder report, managing intake, or tracking who you serve. You don’t need to name a tool. Start with what you want to make easier.</p>
        <p>Apply through our pro bono service request form. It opens in a new tab.</p>
        <div className="grant-actions">
          <a className="grant-button" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply for the grant <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="grant-shell grant-section grant-faq" aria-labelledby="grant-faq">
        <h2 id="grant-faq">Frequently asked questions</h2>
        {faqs.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
      </section>
    </main>
  );
}

export default GrantHome;
