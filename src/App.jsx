import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import useSectionReveal from './hooks/useSectionReveal';
import './App.css';
import './components/GrantNeon.css';
import './components/GrantNeonLower.css';
import './components/GrantNeonPages.css';
import { APPLICATION_OPEN, FALLBACK_APPLY_URL, GRANT_PATH } from './components/grantPath';
import GrantApplication from './components/GrantApplication';
import GrantHome from './components/GrantHome';
import Header from './components/Header';
import MarginRain from './components/MarginRain';
import Projects from './components/Projects';
import ImpactVideo from './components/ImpactVideo';
import VolunteerCommunity from './components/VolunteerCommunity';
import Writing from './components/Writing';
import Book from './components/Book';
import Footer from './components/Footer';
import ExternalRedirect from './components/ExternalRedirect';
import Events from './components/Events';
import Portfolio from './components/Portfolio';
import ScrollToTop from './components/ScrollToTop';
import CookieConsent from './components/CookieConsent';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import CookiePolicy from './components/legal/CookiePolicy';
import AiPolicy from './components/legal/AiPolicy';

function App() {
  const { pathname } = useLocation();
  useSectionReveal(pathname);
  // Every page wears the navy theme. The grant pages also get the margin rain
  // and a footer without the volunteer column.
  const grantRoute = /^\/(?:(?:nonprofit-technology-grant|apply)\/?)?$/.test(pathname);
  const grantHome = (
    <>
      <GrantHome />
      <Projects />
      <Writing showPartners={false} />
      <VolunteerCommunity />
      <ImpactVideo />
      <Book />
    </>
  );
  return (
      <div className="App neon-grant">
        <ScrollToTop />
        {grantRoute && <MarginRain />}
        <Header />
        <Routes>
          <Route path="/" element={grantHome} />
          <Route path={GRANT_PATH} element={grantHome} />
          <Route path="/apply" element={APPLICATION_OPEN ? <GrantApplication /> : <ExternalRedirect to={FALLBACK_APPLY_URL} />} />
          <Route path="/past-projects" element={<Navigate to="/portfolio" replace />} />
          <Route path="/impact-stories" element={<Writing />} />
          {/* Retire the leftover blog and send its old article URLs to the Data Diplomats News page. */}
          <Route path="/blog/*" element={<ExternalRedirect to="https://www.datadiplomats.org/impact-stories" />} />
          <Route path="/diplomats" element={<ExternalRedirect to="https://www.datadiplomats.org" />} />
          <Route path="/events" element={<Events />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/ai-policy" element={<AiPolicy />} />
        </Routes>
        <Footer grantPage={grantRoute} />
        <CookieConsent />
      </div>
  );
}

export default App;
