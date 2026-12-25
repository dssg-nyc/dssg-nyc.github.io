import siteProperties from '../data/siteproperties.json';
import webToLead from '../data/webToLead.json';

// The grant page is the homepage; this path serves the same page for search and links.
export const GRANT_PATH = '/nonprofit-technology-grant';
export const homePath = '/';

// The built-in application opens once a reCAPTCHA site key is set. Without one
// it could not submit, so Apply falls back to the existing Google Form.
export const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || webToLead.recaptchaSiteKey;
export const APPLICATION_OPEN = Boolean(RECAPTCHA_SITE_KEY);
export const FALLBACK_APPLY_URL = siteProperties.adviceFormUrl;
