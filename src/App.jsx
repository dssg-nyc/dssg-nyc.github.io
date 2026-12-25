import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import './components/GrantNeon.css';
import { GRANT_PATH } from './components/grantPath';
import GrantHome from './components/GrantHome';
import GrantApplication from './components/GrantApplication';
import GrantPastProjects from './components/GrantPastProjects';
import Header from './components/Header';
import Home from './components/Home';
import Projects from './components/Projects';
import Writing from './components/Writing';
import Book from './components/Book';
import Footer from './components/Footer';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import Seo from './components/Seo';
import ExternalRedirect from './components/ExternalRedirect';
import Events from './components/Events';
import Portfolio from './components/Portfolio';
import ScrollToTop from './components/ScrollToTop';
import CookieConsent from './components/CookieConsent';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import CookiePolicy from './components/legal/CookiePolicy';
import AiPolicy from './components/legal/AiPolicy';

const grantPreview = import.meta.env.VITE_GRANT_REVIEW_MODE === 'true';

function App() {
  const { pathname, search, hash } = useLocation();
  const themed = grantPreview && /^\/(?:(?:nonprofit-technology-grant|apply|past-projects)\/?)?$/.test(pathname);
  return (
      <div className={themed ? 'App neon-grant' : 'App'}>
        <ScrollToTop />
        <Header grantPreview={grantPreview} />
        <Routes>
          <Route path="/" element={grantPreview ? (
            <Navigate to={{ pathname: GRANT_PATH, search, hash }} replace />
          ) : (
            <>
              <Seo
                title="NYC x DSSG - Data Science for Social Good"
                description="Pro Bono IT, Data and AI consulting for Non-Profits in New York City. Connect with skilled professionals making a difference through technology."
                type="website"
                name="NYC x DSSG"
              />
              <Home />
              <Projects />
              <Writing />
              <Book />
            </>
          )} />
          {grantPreview && <Route path={GRANT_PATH} element={
            <>
              <GrantHome />
              <Projects grantPreview />
              <Writing />
              <Book />
            </>
          } />}
          {grantPreview && <Route path="/apply" element={<GrantApplication />} />}
          {grantPreview && <Route path="/past-projects" element={<GrantPastProjects />} />}
          {grantPreview && <Route path="/impact-stories" element={<Writing />} />}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/diplomats" element={<ExternalRedirect to="https://www.datadiplomats.org" />} />
          <Route path="/events" element={<Events />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/ai-policy" element={<AiPolicy />} />
        </Routes>
        <Footer grantPage={themed} />
        <CookieConsent />
      </div>
  );
}

export default App;
