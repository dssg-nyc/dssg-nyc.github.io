import assert from 'node:assert/strict';
import test from 'node:test';
import { deliverables, validateApplication } from '../src/components/grantApplicationFields.js';

const example = () => {
  const data = new FormData();
  for (const [name, value] of Object.entries({
    contactName: 'Demo Person', contactEmail: 'demo@example.org', organization: 'Example Charity',
    website: 'https://example.org', location: 'Ohio', organizationType: 'Fiscally sponsored project',
    requirements: 'Aggregate program dashboard', timeline: 'Flexible', collaborators: 'Program lead',
    communities: 'Regional participants', dataSource: 'Not sure yet',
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
  const { errors } = validateApplication(data);
  assert.deepEqual(Object.keys(errors).sort(), ['communities','contactEmail','dataSource','deliverables','organizationType','website']);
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

test('orders sixteen questions and inserts Other only as a separate conditional follow-up', async () => {
  const { applicationSteps, applicationFormData, questionCount } = await import('../src/components/grantApplicationSteps.js');
  const ordinary = applicationSteps({ deliverables: ['Dashboard'] });
  const followed = applicationSteps({ deliverables: ['Dashboard', 'Other'] });
  assert.equal(questionCount, 16);
  assert.equal(ordinary.length, 16);
  assert.equal(followed.length, 17);
  assert.equal(new Set(followed.map(({ id }) => id)).size, 17);
  const choice = followed.findIndex(({ id }) => id === 'deliverables');
  assert.deepEqual(followed.slice(choice, choice + 3).map(({ id, number }) => [id, number]), [['deliverables', 10], ['otherDeliverable', 10], ['dataSource', 11]]);
  assert.deepEqual(ordinary.filter(({ optional }) => optional).map(({ id }) => id), ['contactTitle', 'ein', 'references', 'staffHandoff']);
  assert.deepEqual(applicationFormData({ deliverables: ['Dashboard', 'Other'] }).getAll('deliverables'), ['Dashboard', 'Other']);
});

test('checks an optional EIN by format only and puts it at question eight', async () => {
  const data = example();
  assert.equal(validateApplication(data).payload.ein, '');
  for (const value of ['12-3456789', '123456789']) {
    data.set('ein', value);
    assert.equal(validateApplication(data).errors.ein, undefined);
  }
  for (const value of ['123-45-6789', '12345678', '1234567890']) {
    data.set('ein', value);
    assert.ok(validateApplication(data).errors.ein);
  }
  const { applicationSteps } = await import('../src/components/grantApplicationSteps.js');
  const step = applicationSteps({})[7];
  assert.equal(step.id, 'ein');
  assert.equal(step.optional, true);
  assert.match(step.help, /fiscal sponsor/);
  assert.match(step.help, /Do not enter a Social Security number/);
});
