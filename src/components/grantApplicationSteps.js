const baseSteps = [
  { id: 'contactName', title: 'Contact name', placeholder: 'Type your name' },
  { id: 'contactEmail', title: 'Work email', type: 'email', placeholder: 'you@example.org' },
  { id: 'organization', title: 'Organization name', placeholder: 'Type your organization’s name' },
  { id: 'contactTitle', title: 'Your role or title', optional: true, placeholder: 'e.g. Program Director' },
  { id: 'website', title: 'Organization website', type: 'url', placeholder: 'example.org', help: 'For example, example.org. We add https:// for you.' },
  { id: 'location', title: 'State or territory', placeholder: 'e.g. Ohio' },
  { id: 'organizationType', title: 'Organization type', type: 'organizationType', help: 'Choose the option that describes your organization or project.' },
  { id: 'sector', title: 'What nonprofit sector do you belong to?', type: 'sector', help: 'Choose the closest one, or Other.' },
  { id: 'ein', title: 'Employer Identification Number (EIN)', inputMode: 'numeric', placeholder: '12-3456789', help: 'Use your organization’s EIN, or your fiscal sponsor’s EIN if you’re fiscally sponsored. Enter 9 digits, with or without the hyphen. Do not enter a Social Security number.' },
  { id: 'requirements', title: 'What would you like us to help you build?', type: 'textarea', help: 'Describe the main challenge, who will use the tool, and what you want it to do. If you have several ideas, start with the most important one.' },
  { id: 'deliverables', title: 'What kind of deliverable do you need?', type: 'deliverables', help: 'Select all that apply. We’ll scope one deliverable together.' },
  { id: 'dataSource', title: 'Will this engagement use public-record data or your organization’s internal/private data?', type: 'dataSource', help: 'Just tell us which kind. Don’t share any data here.' },
  { id: 'timeline', title: 'Are there any dates we should know about?', help: 'The engagement lasts 48 hours once it starts. Tell us about any outside deadline or say if your timing is flexible.', placeholder: 'e.g. Flexible' },
  { id: 'references', title: 'References or resources', optional: true, type: 'textarea', help: 'Links to public examples, existing tools or public datasets are welcome. Don’t share private files.' },
  { id: 'collaborators', title: 'Who else is involved in the project?', type: 'textarea', help: 'Tell us what roles they’ll play. If it’s just you, say so.' },
  { id: 'communities', title: 'Who does this work impact?', type: 'textarea', help: 'Describe the people or communities the project serves and any geographic boundaries, such as a neighborhood, state, region or nationwide.' },
  { id: 'staffHandoff', title: 'Who could give feedback during the 48-hour engagement?', optional: true, help: 'A role or team name is enough. Please don’t share anyone else’s contact information.', placeholder: 'e.g. Program operations lead' },
].map((step, index) => ({ ...step, number: index + 1 }));

const other = { id: 'otherDeliverable', title: 'What other deliverable do you have in mind?', help: 'Tell us what you meant when you selected Other.', placeholder: 'e.g. A reporting checklist', followUp: true };

export const questionCount = baseSteps.length;

export function applicationSteps(answers) {
  return baseSteps.flatMap((step) => step.id === 'deliverables' && answers.deliverables?.includes('Other')
    ? [step, { ...other, number: step.number }]
    : [step]);
}

export function applicationFormData(answers) {
  const data = new FormData();
  for (const [name, value] of Object.entries(answers)) {
    if (Array.isArray(value)) value.forEach((item) => data.append(name, item));
    else data.set(name, value);
  }
  return data;
}
