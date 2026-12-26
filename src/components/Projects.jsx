import './Projects.css';
import useInViewReveal from './carousel/useInViewReveal';
import StatCounter from './StatCounter';
import SectionLink from './SectionLink';
import ApplyLink from './ApplyLink';

const STATS = [
  { value: '450+', label: 'Registered volunteers' },
  { value: '8+', label: 'Partner organizations' },
  { value: '8+', label: 'Projects completed' },
  { value: '$40k+', label: 'Pro bono value delivered' },
];

const STEPS = [
  {
    title: 'Tell us what’s hard',
    body: 'A short form or a call. We start from the problem your team lives with, not a tool we want to sell.',
  },
  {
    title: 'Meet your diplomats',
    body: 'We match you with trained volunteers who’ve studied organizing as well as data and AI.',
  },
  {
    title: 'Build it together',
    body: 'We build alongside your staff, measure what changed, and hand off something your team can run.',
  },
];

const Projects = () => {
  const [statsRef, areStatsRevealed] = useInViewReveal();

  return (
    <section className="np-section" id="projects">
      <div className="np-wrap">
        <div className="np-head">
          <div>
            <p className="eyebrow">For nonprofits</p>
            <h2 className="display-heading np-title">
              Leveraging Frontier-AI, <span className="marker-highlight">to expand your mission</span>
            </h2>
          </div>
          <p className="np-head-sub">
            Small nonprofit teams carry big missions with almost no technical help. We close the gap by
            transforming your organization into AI-powered Nonprofits (APNs).
          </p>
        </div>

        <ol className="np-steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="np-step paper-card">
              <span className="np-step-number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="np-step-title">{step.title}</h3>
              <p className="np-step-body">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="np-ctas">
          <SectionLink className="button accent" section="book">
            Book a free call
          </SectionLink>
          <ApplyLink className="button quiet">Apply for the grant</ApplyLink>
        </div>

        <div className="np-stats" ref={statsRef}>
          {STATS.map((stat) => (
            <div className="np-stat" key={stat.label}>
              <span className="np-stat-number">
                <StatCounter value={stat.value} isActive={areStatsRevealed} />
              </span>
              <span className="np-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
