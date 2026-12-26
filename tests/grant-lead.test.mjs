import test from 'node:test';
import assert from 'node:assert/strict';
import { grantLead } from '../src/components/grantLead.js';

const payload = {
  contactName: 'Sam Q Example', contactEmail: 'Sam@Example.org', organization: 'Example Fund', contactTitle: '',
  website: 'https://example.org', location: 'Ohio', organizationType: 'Fiscally sponsored project', ein: '12-3456789',
  requirements: 'A reporting dashboard.', deliverables: ['Dashboard', 'Data Science & AB Testing'], otherDeliverable: '',
  sector: 'Museums', dataSource: 'Public-record data', timeline: 'Flexible', references: '', collaborators: 'Program team', communities: 'Residents', staffHandoff: '',
};

test('maps an application onto Lead fields and keeps every answer readable', () => {
  const lead = grantLead(payload);
  assert.equal(lead.FirstName, 'Sam');
  assert.equal(lead.LastName, 'Q Example');
  assert.equal(lead.Email, 'sam@example.org');
  assert.equal(lead.EIN__c, '123456789');
  assert.equal(lead.Sector__c, 'Museums (NTEE A50)');
  assert.equal(lead.Data_Source__c, 'Public-record data');
  assert.equal(lead.Deliverables__c, 'Dashboard;Data Science & AB testing');
  assert.match(lead.Description, /Organization type: Fiscally sponsored project/);
  assert.equal(lead.Organization_Type__c, 'Fiscally sponsored project');
  assert.ok(!('Title' in lead) && !('Other_Deliverable__c' in lead) && !('Feedback_Contact__c' in lead));
  const other = grantLead({ ...payload, organizationType: '501(c)(3) public charity', otherDeliverable: 'A form', staffHandoff: 'Program lead' });
  assert.equal(other.Organization_Type__c, '501c3');
  assert.equal(other.Other_Deliverable__c, 'A form');
  assert.equal(other.Feedback_Contact__c, 'Program lead');
});
