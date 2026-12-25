export const deliverables = [
  'Map', 'Website Development', 'Database Management', 'UX Research and Design',
  'Front End Development', 'AI Workflow Automation', 'Statistical Modeling & Analysis',
  'Dashboard', 'AI Deployment', 'Data Science & AB Testing', 'Other',
];

export const organizationTypes = ['501(c)(3) public charity', 'Fiscally sponsored project'];

export const limits = {
  contactName: 120, contactEmail: 254, organization: 180, contactTitle: 120,
  website: 400, location: 120, organizationType: 90, ein: 20, staffHandoff: 150, requirements: 3000,
  otherDeliverable: 150, timeline: 150, references: 1200, collaborators: 1500, communities: 1500,
};

export function validateApplication(formData) {
  const payload = Object.fromEntries(Object.keys(limits).map((key) => [key, String(formData.get(key) ?? '').trim()]));
  payload.deliverables = formData.getAll('deliverables').map(String);
  const errors = {};
  for (const key of ['contactName', 'contactEmail', 'organization', 'website', 'location', 'organizationType', 'requirements', 'timeline', 'collaborators', 'communities']) {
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
  if (!payload.deliverables.length || payload.deliverables.some((value) => !deliverables.includes(value))) {
    errors.deliverables = 'Choose at least one deliverable.';
  }
  if (payload.deliverables.includes('Other') && !payload.otherDeliverable) errors.otherDeliverable = 'Tell us what other deliverable you have in mind.';
  if (!payload.deliverables.includes('Other')) payload.otherDeliverable = '';
  return { payload, errors };
}
