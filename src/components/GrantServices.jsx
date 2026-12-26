import './GrantServices.css';

// Line icons on a 48-unit grid: orange strokes, one soft orange fill each.
const Icon = ({ children }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

const SERVICES = [
  {
    title: 'Data dashboards',
    body: 'Grant-ready reporting your funders and board can read.',
    icon: (
      <>
        <rect x="6" y="8" width="36" height="32" rx="3" />
        <path className="fill" d="M13 33V26H18V33ZM22 33V20H27V33ZM31 33V15H36V33Z" />
        <path d="M11 33H38" />
      </>
    ),
  },
  {
    title: 'Responsible AI',
    body: 'Agents and automation scoped to your data, policies, and people.',
    icon: (
      <>
        <path d="M24 5L39 11V23C39 32.5 32.8 39.4 24 43C15.2 39.4 9 32.5 9 23V11Z" />
        <circle className="fill" cx="24" cy="23" r="5" />
        <path d="M24 12V18M24 28V34M13 23H19M29 23H35" />
      </>
    ),
  },
  {
    title: 'Websites & tools',
    body: 'Modernized sites, intake forms, and internal tools.',
    icon: (
      <>
        <rect x="5" y="9" width="38" height="30" rx="3" />
        <path d="M5 17H43M10 13H11M15 13H16" />
        <rect className="fill" x="11" y="23" width="11" height="10" rx="1.5" />
        <path d="M27 24H37M27 29H37M27 34H33" />
      </>
    ),
  },
  {
    title: 'Databases & pipelines',
    body: 'Clean up scattered spreadsheets into one source of truth.',
    icon: (
      <>
        <rect x="5" y="7" width="12" height="10" rx="2" />
        <rect x="5" y="31" width="12" height="10" rx="2" />
        <path d="M17 12H22V36H17M22 24H28" />
        <path className="fill" d="M28 16C28 13.8 31.1 12 35 12S42 13.8 42 16V32C42 34.2 38.9 36 35 36S28 34.2 28 32Z" />
        <path d="M28 16C28 18.2 31.1 20 35 20S42 18.2 42 16M28 24C28 26.2 31.1 28 35 28S42 26.2 42 24" />
      </>
    ),
  },
  {
    title: 'Impact research',
    body: 'Causal analysis that shows what your programs actually change.',
    icon: (
      <>
        <circle className="fill" cx="21" cy="21" r="14" />
        <path d="M31.5 31.5L42 42M13 26L18 21L23 24L30 15M24 15H30V21" />
      </>
    ),
  },
  {
    title: 'Staff training',
    body: 'Hands-on AI workshops so your team keeps the skills.',
    icon: (
      <>
        <path className="fill" d="M24 8L44 17L24 26L4 17Z" />
        <path d="M12 22V34C15 37.5 19 39 24 39S33 37.5 36 34V22M44 17V30" />
        <circle cx="44" cy="33" r="2.5" />
      </>
    ),
  },
];

function GrantServices() {
  return (
    <section className="grant-shell grant-section grant-services" aria-labelledby="grant-services">
      <h2 id="grant-services">What we can help with</h2>
      <ul>
        {SERVICES.map(({ title, body, icon }) => (
          <li key={title}>
            <span className="grant-service-icon"><Icon>{icon}</Icon></span>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default GrantServices;
