import PropTypes from 'prop-types';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import './Header.css';
import './GrantNavigation.css';
import { homePath } from './grantPath';

// Above this width the full nav bar fits and the hamburger is hidden.
// Kept in sync with the breakpoint in Header.css.
const DESKTOP_QUERY = '(min-width: 1001px)';

const Header = ({ grantPreview = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  // Any navigation dismisses the panel, including back/forward.
  useEffect(() => {
    closeMenu();
  }, [location, closeMenu]);

  // The panel covers the page, so the page behind it must not scroll.
  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  // Widening to desktop hides the toggle — close so the scroll lock lifts with it.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [closeMenu]);

  const handleAnchorClick = (e, hash) => {
    e.preventDefault();
    closeMenu();
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
    } else {
      navigate(hash);
    }
  };

  return (
    <>
      <header className={`modern-header ${isScrolled ? 'scrolled' : ''}${grantPreview ? ' grant-original-nav' : ''}`}>
        <div className="header-container">
          <div className="logo-section">
            {grantPreview ? (
              <Link to={homePath} className="logo-link" onClick={closeMenu}>
                <img src="/images/grant-dec22-logo.webp" alt="" className="logo-img" />
                <span className="logo-text">
                  <span className="logo-title">NYC-DSSG</span>
                  <span className="logo-subtitle">Data Diplomats</span>
                </span>
              </Link>
            ) : (
              <a href="/#home" onClick={(e) => handleAnchorClick(e, '#home')} className="logo-link">
                <img src="/images/logo3.png" alt="" className="logo-img" />
                <span className="logo-text">
                  <span className="logo-title">NYC-DSSG</span>
                  <span className="logo-subtitle">Data Diplomats</span>
                </span>
              </a>
            )}
          </div>

          <button
            type="button"
            className={`nav-toggle ${isMenuOpen ? 'is-open' : ''}`}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>

          <nav
            id="primary-nav"
            className={`nav-menu ${isMenuOpen ? 'is-open' : ''}`}
            aria-label="Main navigation"
          >
            {grantPreview ? (
              <>
                <NavLink to={homePath} className="nav-link" onClick={closeMenu}>The Grant</NavLink>
                <NavLink to="/past-projects" className="nav-link" onClick={closeMenu}>Past Projects</NavLink>
              </>
            ) : (
              <>
                <a href="/#projects" onClick={(e) => handleAnchorClick(e, '#projects')} className="nav-link">For Nonprofits</a>
                <a href="/#writing" onClick={(e) => handleAnchorClick(e, '#writing')} className="nav-link">Impact Stories</a>
              </>
            )}
            <NavLink to="/portfolio" className="nav-link" onClick={closeMenu}>
              Our Work
            </NavLink>
            <NavLink to="/events" className="nav-link" onClick={closeMenu}>
              Events
            </NavLink>

            {/* Right group: the volunteer path, set apart so it reads as its own track. */}
            <span className="nav-divider" aria-hidden="true" />
            <a
              href="https://www.datadiplomats.org"
              className="nav-link nav-link-program"
              onClick={closeMenu}
            >
              Data Diplomats
            </a>
            {grantPreview ? (
              <NavLink to="/apply" className="nav-link button-nav" onClick={closeMenu}>Apply</NavLink>
            ) : (
              <a
                href="https://givebutter.com/aiforgood"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link button-nav"
                onClick={closeMenu}
              >
                Donate
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* Sibling of the header: .modern-header's backdrop-filter would trap a
          fixed-position child inside its own box. */}
      {isMenuOpen && (
        <div className="nav-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}
    </>
  );
};

Header.propTypes = { grantPreview: PropTypes.bool };

export default Header;
