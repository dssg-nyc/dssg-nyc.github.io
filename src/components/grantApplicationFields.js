export const deliverables = [
  'Map', 'Website Development', 'Database Management', 'UX Research and Design',
  'Front End Development', 'AI Workflow Automation', 'Statistical Modeling & Analysis',
  'Dashboard', 'AI Deployment', 'Data Science & AB Testing', 'Other',
];

export const organizationTypes = ['501(c)(3) public charity', 'Fiscally sponsored project'];

// What applicants see, mapped to the Sector__c picklist value in Salesforce.
export const sectorValues = {
  Museums: 'Museums (NTEE A50)',
  Newsrooms: 'Newsrooms (NTEE A30)',
  Immigration: 'Immigration (NTEE R21)',
  'Food sustainability': 'Food sustainability (NTEE K)',
  'Mental health': 'Mental health (NTEE F)',
  'Youth education': 'Youth education (NTEE B)',
  Transportation: 'Transportation (NTEE W40)',
  Democracy: 'Democracy (NTEE R40)',
  Other: 'Other',
};
export const sectors = Object.keys(sectorValues);

// Adds https:// to a bare domain and repairs a mistyped "https:/" or "http//".
export function normalizeWebsite(value) {
  const text = value.trim();
  if (!text) return '';
  if (/^https?[:;/]/i.test(text)) return text.replace(/^(https?)[:;]?\/*/i, (_, scheme) => `${scheme.toLowerCase()}://`);
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`;
}

// Matches the Data_Source__c picklist values in Salesforce.
export const dataSources = ['Public-record data', 'Internal or private data', 'Both', 'Not sure yet'];

export const limits = {
  contactName: 80, contactEmail: 80, organization: 180, contactTitle: 120,
  website: 255, location: 80, organizationType: 90, sector: 40, ein: 20, staffHandoff: 150, requirements: 3000, dataSource: 40,
  otherDeliverable: 150, timeline: 150, references: 1200, collaborators: 1500, communities: 1500,
};

export function validateApplication(formData) {
  const payload = Object.fromEntries(Object.keys(limits).map((key) => [key, String(formData.get(key) ?? '').trim()]));
  payload.website = normalizeWebsite(payload.website);
  payload.deliverables = formData.getAll('deliverables').map(String);
  const errors = {};
  for (const key of ['contactName', 'contactEmail', 'organization', 'website', 'location', 'organizationType', 'sector', 'ein', 'requirements', 'dataSource', 'timeline', 'collaborators', 'communities']) {
    if (!payload[key]) errors[key] = 'Please complete this field.';
  }
  for (const [key, max] of Object.entries(limits)) {
    if (payload[key].length > max) errors[key] = `Use ${max} characters or fewer.`;
  }
  if (payload.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.contactEmail)) {
    errors.contactEmail = 'Enter a valid email address.';
  }
  if (payload.ein && !/^\d{2}-?\d{7}$/.test(payload.ein)) {
    errors.ein = 'Enter a 9-digit EIN, with or without the hyphen (for example, 12-3456789).';
  }
  if (payload.website) {
    try {
      const url = new URL(payload.website);
      if (!['https:', 'http:'].includes(url.protocol) || !url.hostname.includes('.') || url.username || url.password) throw new Error();
    } catch {
      errors.website = 'Enter a website address starting with https:// or http://.';
    }
  }
  if (!organizationTypes.includes(payload.organizationType)) errors.organizationType = 'Choose one of the eligible organization types.';
  if (!sectors.includes(payload.sector)) errors.sector = 'Choose one of the options.';
  if (!dataSources.includes(payload.dataSource)) errors.dataSource = 'Choose one of the options.';
  if (!payload.deliverables.length || payload.deliverables.some((value) => !deliverables.includes(value))) {
    errors.deliverables = 'Choose at least one deliverable.';
  }
  if (payload.deliverables.includes('Other') && !payload.otherDeliverable) errors.otherDeliverable = 'Tell us what other deliverable you have in mind.';
  if (!payload.deliverables.includes('Other')) payload.otherDeliverable = '';
  return { payload, errors };
}
