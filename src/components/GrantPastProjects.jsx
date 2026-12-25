import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Seo from './Seo';
import { GRANT_PATH } from './grantPath';
import copy from '../data/grant-past-projects.json';

function GrantPastProjects() {
  return (
    <main className="grant-page grant-past-projects">
      <Seo title="Past Projects & Grant Scope Examples | NYC-DSSG" description={copy.intro} type="website" name="Data Diplomats for Nonprofits" />
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      <div className="grant-shell grant-section">
        <p className="grant-kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        <p className="grant-lede">{copy.intro}</p>
      </div>
      {[copy.scope, copy.examples].map(({ kicker, title, intro, items }) => (
        <section className="grant-shell grant-section" key={title}>
          {kicker && <p className="grant-kicker">{kicker}</p>}
          <h2>{title}</h2>
          <p>{intro}</p>
          <ul className="grant-phases">
            {items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
          </ul>
        </section>
      ))}
      <div className="grant-shell grant-section grant-actions">
        <Link className="grant-text-link" to="/portfolio">Explore our civic tech portfolio →</Link>
        <Link className="grant-text-link" to="/impact-stories">Read impact stories →</Link>
        <Link className="grant-text-link" to={GRANT_PATH}>Back to the grant →</Link>
      </div>
    </main>
  );
}

export default GrantPastProjects;
