// Maps a validated grant application to a Salesforce Lead, following
// nonprofit-success-ai/docs/salesforce-lead-fields.md. webToLead.js turns
// the result into the Web-to-Lead form post.

import { sectorValues } from './grantApplicationFields.js';

const readable = [
  ['contactName', 'Contact name'], ['contactEmail', 'Work email'], ['organization', 'Organization'],
  ['contactTitle', 'Role'], ['website', 'Website'], ['location', 'State or territory'],
  ['organizationType', 'Organization type'], ['sector', 'Sector'], ['ein', 'EIN'], ['requirements', 'What to build'],
  ['deliverables', 'Deliverables'], ['otherDeliverable', 'Other deliverable'], ['dataSource', 'Data source'], ['timeline', 'Dates'],
  ['references', 'References'], ['collaborators', 'Who else is involved'],
  ['communities', 'Who the work impacts'], ['staffHandoff', 'Who gives feedback'],
];

// Form label to Organization_Type__c picklist value.
const organizationTypeValues = {
  '501(c)(3) public charity': '501c3',
  'Fiscally sponsored project': 'Fiscally sponsored project',
};

export function grantLead(payload) {
  const words = payload.contactName.trim().split(/\s+/);
  const lead = {
    LastName: words.length > 1 ? words.slice(1).join(' ') : words[0],
    Email: payload.contactEmail.toLowerCase(),
    Company: payload.organization,
    Website: payload.website,
    State: payload.location,
    LeadSource: 'Web',
    Status: 'New',
    Description: ['In-kind tech grant application', ...readable.flatMap(([key, label]) => {
      const value = [].concat(payload[key] ?? []).join('; ');
      return value ? [`${label}: ${value}`] : [];
    })].join('\n'),
    Organization_Type__c: organizationTypeValues[payload.organizationType],
    Project_Requirements__c: payload.requirements,
    // The org's picklist spells this one with a lower-case "testing".
    Deliverables__c: payload.deliverables.map((item) => item.replace('AB Testing', 'AB testing')).join(';'),
    Sector__c: sectorValues[payload.sector],
    EIN__c: payload.ein.replace(/\D/g, ''),
    Data_Source__c: payload.dataSource,
    Expected_Timeline__c: payload.timeline,
    Project_Stakeholders__c: payload.collaborators,
    Community_Impact__c: payload.communities,
  };
  if (words.length > 1) [lead.FirstName] = words;
  if (payload.contactTitle) lead.Title = payload.contactTitle;
  if (payload.references) lead.References_Resources__c = payload.references;
  if (payload.otherDeliverable) lead.Other_Deliverable__c = payload.otherDeliverable;
  if (payload.staffHandoff) lead.Feedback_Contact__c = payload.staffHandoff;
  return lead;
}
