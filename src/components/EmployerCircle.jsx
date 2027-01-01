import { useEffect, useRef, useState } from 'react';
import './EmployerCircle.css';

/* One circle per organization named at volunteer sign-up. Companies in the global
   top 100 by market value (31 Dec 2026), and their subsidiaries, are outlined
   and drawn larger. */
// The logos are inlined in employers.json (about 400 kB), so it is fetched only when the
// reader gets close to the circle. RADIUS matches data.radius and holds its space until then.
const RADIUS = 294.6;

const EmployerCircle = () => {
  const ref = useRef(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    let active = true;
    const load = () => import('../data/employers.json')
      .then((module) => { if (active) setData(module.default); })
      .catch(() => {});
    if (!('IntersectionObserver' in window)) {
      load();
      return () => { active = false; };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      load();
    }, { rootMargin: '1200px 0px' });
    observer.observe(ref.current);
    return () => { active = false; observer.disconnect(); };
  }, []);

  const R = data?.radius ?? RADIUS;
  const items = data?.items ?? [];
  return (
    <figure className="employer-circle" ref={ref}>
      <h2 className="display-heading">Our volunteers are from these organizations</h2>
      <p className="employer-circle-sub">
        They range from global tech giants and banks to city agencies, hospitals and universities.
      </p>
      <svg viewBox={`${-R - 2} ${-R - 2} ${2 * R + 4} ${2 * R + 4}`} role="img" aria-label={`Volunteer organizations, including ${items.filter((i) => i.top).map((i) => i.name).join(', ')}`}>
        <circle className="employer-boundary" r={R} />
        {items.map((item) => {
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
      <figcaption>Self-affiliated, from the volunteer intake survey.</figcaption>
    </figure>
  );
};

export default EmployerCircle;
