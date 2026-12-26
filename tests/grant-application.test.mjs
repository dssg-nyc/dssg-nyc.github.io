import assert from 'node:assert/strict';
import test from 'node:test';
import { deliverables, validateApplication } from '../src/components/grantApplicationFields.js';

const example = () => {
  const data = new FormData();
  for (const [name, value] of Object.entries({
    contactName: 'Demo Person', contactEmail: 'demo@example.org', organization: 'Example Charity',
    website: 'https://example.org', location: 'Ohio', organizationType: 'Fiscally sponsored project',
    requirements: 'Aggregate program dashboard', timeline: 'Flexible', collaborators: 'Program lead',
    communities: 'Regional participants', dataSource: 'Not sure yet', sector: 'Other', ein: '12-3456789',
  })) data.set(name, value);
  data.append('deliverables', 'Dashboard');
  return data;
};

test('retains the eleven source choices and validates a synthetic nonprofit submission', () => {
  assert.equal(deliverables.length, 11);
  assert.deepEqual(validateApplication(example()).errors, {});
});

test('reports required fields and rejects unsupported applicant types, choices, URLs and contact details', () => {
  const data = example();
  data.delete('communities');
  data.set('organizationType', 'Private Company');
  data.set('deliverables', 'Unsupported');
  data.set('website', 'ftp://example.org');
  data.set('contactEmail', 'not-an-email');
  data.set('dataSource', 'Other data');
  data.set('sector', 'Space');
  data.delete('ein');
  const { errors } = validateApplication(data);
  assert.deepEqual(Object.keys(errors).sort(), ['communities','contactEmail','dataSource','deliverables','ein','organizationType','sector','website']);
});

test('requires a description for Other and ignores a stale description when deselected', () => {
  const data = example();
  data.append('deliverables', 'Other');
  assert.ok(validateApplication(data).errors.otherDeliverable);
  data.set('otherDeliverable', 'Reporting checklist');
  assert.equal(validateApplication(data).payload.otherDeliverable, 'Reporting checklist');
  data.set('deliverables', 'Dashboard');
  assert.equal(validateApplication(data).payload.otherDeliverable, '');
});

test('orders seventeen questions and inserts Other only as a separate conditional follow-up', async () => {
  const { applicationSteps, applicationFormData, questionCount } = await import('../src/components/grantApplicationSteps.js');
  const ordinary = applicationSteps({ deliverables: ['Dashboard'] });
  const followed = applicationSteps({ deliverables: ['Dashboard', 'Other'] });
  assert.equal(questionCount, 17);
  assert.equal(ordinary.length, 17);
  assert.equal(followed.length, 18);
  assert.equal(new Set(followed.map(({ id }) => id)).size, 18);
  const choice = followed.findIndex(({ id }) => id === 'deliverables');
  assert.deepEqual(followed.slice(choice, choice + 3).map(({ id, number }) => [id, number]), [['deliverables', 11], ['otherDeliverable', 11], ['dataSource', 12]]);
  assert.deepEqual(ordinary.filter(({ optional }) => optional).map(({ id }) => id), ['contactTitle', 'references', 'staffHandoff']);
  assert.deepEqual(applicationFormData({ deliverables: ['Dashboard', 'Other'] }).getAll('deliverables'), ['Dashboard', 'Other']);
});

test('requires an EIN, checks its format and puts it at question nine', async () => {
  const data = example();
  data.delete('ein');
  assert.ok(validateApplication(data).errors.ein);
  for (const value of ['12-3456789', '123456789']) {
    data.set('ein', value);
    assert.equal(validateApplication(data).errors.ein, undefined);
  }
  for (const value of ['123-45-6789', '12345678', '1234567890']) {
    data.set('ein', value);
    assert.ok(validateApplication(data).errors.ein);
  }
  const { applicationSteps } = await import('../src/components/grantApplicationSteps.js');
  const step = applicationSteps({})[8];
  assert.equal(step.id, 'ein');
  assert.equal(step.optional, undefined);
  assert.match(step.help, /fiscal sponsor/);
  assert.match(step.help, /Do not enter a Social Security number/);
});

test('adds https to a bare domain and leaves full addresses alone', async () => {
  const { normalizeWebsite } = await import('../src/components/grantApplicationFields.js');
  for (const [input, expected] of [
    ['example.org', 'https://example.org'], ['www.example.org/about', 'https://www.example.org/about'],
    ['http://example.org', 'http://example.org'], ['HTTPS:/example.org', 'https://example.org'],
    ['httpbin.org', 'https://httpbin.org'], ['', ''],
  ]) assert.equal(normalizeWebsite(input), expected);
  for (const bad of ['not a site', 'someone@example.org', 'ftp://example.org', 'example']) {
    const data = example();
    data.set('website', bad);
    assert.ok(validateApplication(data).errors.website, bad);
  }
});
