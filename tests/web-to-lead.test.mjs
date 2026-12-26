import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webToLeadEntries } from '../src/components/webToLead.js';

const config = JSON.parse(readFileSync(new URL('../src/data/webToLead.json', import.meta.url), 'utf8'));
const payload = {
  contactName: 'Sam Example', contactEmail: 'sam@example.org', organization: 'Example Fund', contactTitle: 'Director',
  website: 'https://example.org', location: 'Ohio', organizationType: '501(c)(3) public charity', ein: '12-3456789',
  requirements: 'A reporting dashboard.', deliverables: ['Dashboard', 'Other'], otherDeliverable: 'A form',
  sector: 'Museums', dataSource: 'Both', timeline: 'Flexible', references: 'https://example.org/r', collaborators: 'Program team', communities: 'Residents', staffHandoff: 'Program lead',
};

test('posts every answer under a Web-to-Lead name', () => {
  const entries = webToLeadEntries(payload, config, { recaptchaResponse: 'token', timestamp: 1 });
  const all = (name) => entries.filter(([key]) => key === name).map(([, value]) => value);
  assert.deepEqual(all('oid'), [config.orgId]);
  assert.deepEqual(all('last_name'), ['Example']);
  assert.deepEqual(all('URL'), ['https://example.org']);
  assert.deepEqual(all(config.customFieldIds.Deliverables__c), ['Dashboard', 'Other']);
  for (const id of Object.values(config.customFieldIds)) assert.ok(all(id).length, id);
  assert.deepEqual(all('g-recaptcha-response'), ['token']);
  assert.equal(all('Status').length, 0);
});
