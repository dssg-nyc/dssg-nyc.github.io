import data from '../data/employers.json';
import './EmployerCircle.css';

/* One circle per employer named at volunteer sign-up. Companies in the global
   top 100 by market value (31 Dec 2026), and their subsidiaries, are outlined
   and drawn larger. */
const EmployerCircle = () => {
  const R = data.radius;
  return (
    <figure className="employer-circle">
      <p className="eyebrow">Employers</p>
      <h2 className="display-heading">Our volunteers are from these organizations</h2>
      <p className="employer-circle-sub">
        They range from global tech giants and banks to city agencies, hospitals and universities.
      </p>
      <svg viewBox={`${-R - 2} ${-R - 2} ${2 * R + 4} ${2 * R + 4}`} role="img" aria-label={`Volunteer employers, including ${data.items.filter((i) => i.top).map((i) => i.name).join(', ')}`}>
        <circle className="employer-boundary" r={R} />
        {data.items.map((item) => {
          const side = item.r * 1.35;
          return (
            <g key={item.name} className={item.top ? 'employer is-top' : 'employer'}>
              <title>{item.name}</title>
              <circle cx={item.x} cy={item.y} r={item.r} />
              {item.logo ? (
                <image href={item.logo} x={item.x - side / 2} y={item.y - side / 2} width={side} height={side} preserveAspectRatio="xMidYMid meet" />
              ) : (
                <text x={item.x} y={item.y} textAnchor="middle" dominantBaseline="central" style={{ fontSize: Math.min(item.r * 0.68, (item.r * 2.6) / item.abbr.length) }}>{item.abbr}</text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>
        One circle per employer named at volunteer sign-up. Companies in the global top 100 by market
        value, and their subsidiaries, are outlined and drawn larger.
      </figcaption>
    </figure>
  );
};

export default EmployerCircle;
