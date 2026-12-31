import LogoCloud from './LogoCloud';
import EmployerCircle from './EmployerCircle';
import partnerLogos from '../data/partnerlogos.json';
import './VolunteerCommunity.css';

const VolunteerCommunity = () => (
  <section className="stories-section community-section" aria-label="Our members, event collaborators and volunteers">
    <div className="stories-wrap">
      <div className="partner-logo-grid">
        <LogoCloud title="Our members" logos={partnerLogos.members} />
        <LogoCloud title="Event collaborators" logos={partnerLogos.eventCollaborators} />
      </div>
      <EmployerCircle />
    </div>
  </section>
);

export default VolunteerCommunity;
