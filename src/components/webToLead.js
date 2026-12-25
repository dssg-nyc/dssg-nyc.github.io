import { grantLead } from './grantLead.js';

// Web-to-Lead's names for the standard Lead fields.
const standardNames = {
  FirstName: 'first_name', LastName: 'last_name', Email: 'email', Company: 'company', Title: 'title',
  Website: 'URL', State: 'state', LeadSource: 'lead_source', Description: 'description',
};

// Returns the [name, value] pairs of the form post. Multi-select values repeat the name.
export function webToLeadEntries(payload, config, { recaptchaResponse, timestamp }) {
  const entries = [
    ['captcha_settings', JSON.stringify({ keyname: config.recaptchaKeyName, fallback: 'true', orgId: config.orgId, ts: String(timestamp) })],
    ['oid', config.orgId],
    ['retURL', config.returnUrl],
  ];
  for (const [field, value] of Object.entries(grantLead(payload))) {
    // Salesforce applies its own default status to web leads.
    if (field === 'Status' || !value) continue;
    const name = standardNames[field] ?? config.customFieldIds[field];
    if (!name) throw new Error(`No Web-to-Lead name for ${field}`);
    const values = field === 'Deliverables__c' ? value.split(';') : [value];
    values.forEach((item) => entries.push([name, item]));
  }
  entries.push(['g-recaptcha-response', recaptchaResponse]);
  return entries;
}

export function postWebToLead(action, entries) {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = action;
  form.acceptCharset = 'UTF-8';
  form.hidden = true;
  for (const [name, value] of entries) {
    const field = document.createElement('textarea');
    field.name = name;
    field.value = value;
    form.append(field);
  }
  document.body.append(form);
  form.submit();
}
