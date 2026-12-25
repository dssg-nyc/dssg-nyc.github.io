import siteProperties from '../data/siteproperties.json';

// The grant page is the homepage; this path serves the same page for search and links.
export const GRANT_PATH = '/nonprofit-technology-grant';
export const homePath = '/';

// Applications go to the existing Google Form until the site saves to Salesforce.
export const APPLY_URL = siteProperties.adviceFormUrl;
