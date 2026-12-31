import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from './Seo';
import { NeonScene } from './GrantHomeMotion';
import { dataSources, deliverables, limits, organizationTypes, sectors, validateApplication } from './grantApplicationFields';
import { applicationFormData, applicationSteps, questionCount } from './grantApplicationSteps';
import { GRANT_PATH, RECAPTCHA_SITE_KEY } from './grantPath';
import Recaptcha from './Recaptcha';
import { postWebToLead, webToLeadEntries } from './webToLead';
import webToLead from '../data/webToLead.json';
import { markGrantSubmitPending, reportGrantConversion } from '../consent/consent';
import './GrantApplication.css';

const radioOptions = { organizationType: organizationTypes, sector: sectors, dataSource: dataSources };

function GrantApplication() {
  const [params] = useSearchParams();
  // Salesforce sends the applicant back to /apply/?submitted=1.
  const [screen, setScreen] = useState(params.get('submitted') ? 'complete' : 'intro');
  const [sending, setSending] = useState(false);
  const captcha = useRef({ response: '', timestamp: 0 });
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const heading = useRef(null);
  const beforeEdit = useRef(null);
  const returnToEdit = useRef(null);
  const body = useRef(null);
  const steps = applicationSteps(answers);
  const index = steps.findIndex(({ id }) => id === screen);
  const step = steps[index];

  useLayoutEffect(() => {
    if (screen === 'review' && returnToEdit.current) {
      const editButton = document.getElementById(`apply-edit-${returnToEdit.current}`);
      returnToEdit.current = null;
      if (editButton && body.current) {
        editButton.focus({ preventScroll: true });
        // Scroll the answers, not the page: the form never moves.
        const list = body.current;
        list.scrollTop += editButton.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 2;
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [screen]);

  const returned = params.get('submitted') === '1';
  useEffect(() => {
    if (returned) reportGrantConversion();
  }, [returned]);

  // Coming back with the browser's Back button must not leave Send disabled.
  useEffect(() => {
    const reset = () => setSending(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const move = (destination) => {
    captcha.current.response = '';
    setError('');
    setScreen(destination);
  };

  const update = (name, value) => {
    setAnswers((old) => {
      const next = { ...old, [name]: value };
      if (name === 'deliverables' && !value.includes('Other')) delete next.otherDeliverable;
      return next;
    });
    if (error) setError('');
  };

  const edit = (name) => {
    beforeEdit.current = answers;
    returnToEdit.current = name;
    setEditMode(true);
    move(name);
  };

  const back = () => {
    if (editMode) {
      setAnswers(beforeEdit.current);
      beforeEdit.current = null;
      setEditMode(false);
      move('review');
    } else if (screen === 'review') move(steps.at(-1).id);
    else move(steps[index - 1]?.id ?? 'intro');
  };

  const submit = (event) => {
    event.preventDefault();
    if (sending) return;
    const { payload, errors } = validateApplication(applicationFormData(answers));
    if (step) {
      if (errors[step.id]) {
        setError(errors[step.id]);
        event.currentTarget.querySelector(`[name="${step.id}"]`)?.focus({ preventScroll: true });
        return;
      }
      // Show the applicant the address as it will be sent.
      if (step.id === 'website') setAnswers((old) => ({ ...old, website: payload.website }));
      const next = steps[index + 1];
      if (editMode && !(step.id === 'deliverables' && next?.followUp && errors.otherDeliverable)) {
        beforeEdit.current = null;
        setEditMode(false);
        move('review');
      } else move(next?.id ?? 'review');
    } else if (screen === 'review') {
      const firstInvalid = steps.find(({ id }) => errors[id]);
      if (firstInvalid) {
        edit(firstInvalid.id);
        setError(errors[firstInvalid.id]);
        return;
      }
      if (!captcha.current.response) {
        setError('Check the "I\'m not a robot" box before sending.');
        body.current?.scrollTo({ top: body.current.scrollHeight });
        return;
      }
      setSending(true);
      const entries = webToLeadEntries(payload, webToLead, {
        recaptchaResponse: captcha.current.response, timestamp: captcha.current.timestamp,
      });
      markGrantSubmitPending();
      postWebToLead(webToLead.action, entries);
    }
  };

  const toggleDeliverable = (option, selected) => {
    const previous = answers.deliverables ?? [];
    update('deliverables', selected ? [...previous, option] : previous.filter((item) => item !== option));
  };

  const describe = [step?.help && 'apply-help', error && 'apply-error'].filter(Boolean).join(' ') || undefined;
  const props = step && {
    id: `apply-${step.id}`, name: step.id, maxLength: limits[step.id], required: !step.optional,
    'aria-labelledby': 'apply-question', 'aria-describedby': describe,
    'aria-invalid': error ? true : undefined,
  };
  const input = step && (
    step.type === 'deliverables' ? (
      <div className="apply-choices" role="group" aria-labelledby="apply-question" aria-describedby={describe}>
        {deliverables.map((item) => <label className="apply-choice" key={item}><input name={step.id} type="checkbox" value={item} checked={answers.deliverables?.includes(item) ?? false} onChange={(event) => toggleDeliverable(item, event.target.checked)} /><span>{item}</span></label>)}
      </div>
    ) : radioOptions[step.type] ? (
      <div className="apply-choices apply-choices-stacked" role="radiogroup" aria-required="true" aria-labelledby="apply-question" aria-describedby={describe}>
        {radioOptions[step.type].map((item) => <label className="apply-choice" key={item}><input name={step.id} type="radio" value={item} checked={answers[step.id] === item} onChange={() => update(step.id, item)} /><span>{item}</span></label>)}
      </div>
    ) : step.type === 'textarea' ? (
      <textarea {...props} rows="4" placeholder="Type your answer" value={answers[step.id] ?? ''} onChange={(event) => update(step.id, event.target.value)} />
    ) : (
      <input {...props} type={step.type ?? 'text'} inputMode={step.inputMode} placeholder={step.placeholder} autoComplete="off" value={answers[step.id] ?? ''} onChange={(event) => update(step.id, event.target.value)} />
    )
  );

  return (
    <main className="apply-draft" id="main-content" data-screen={screen}>
      <Seo title="Apply for the Nonprofit Technology Grant | NYC-DSSG" description="Tell us about your nonprofit and the data or technology problem you want to solve." type="website" name="Data Diplomats for Nonprofits" />
      <div className="apply-shell">
        <aside className="apply-brand" aria-label="Grant details">
          <NeonScene compact />
          <div className="apply-brand-copy">
            <p className="apply-kicker">Nonprofit technology grant</p>
            <p className="apply-brand-title">One tool.<br />48 hours.</p>
            <p>Up to $5,000 in pro bono engineering and data science services, not a cash award.</p>
          </div>
        </aside>
        <div className="apply-panel">
          <header className="apply-panel-top">
            <span>Grant application</span>
            <Link to={GRANT_PATH} className="apply-exit">← Back to the grant</Link>
          </header>
          {screen === 'intro' ? (
            <section className="apply-content apply-welcome">
              <div className="apply-column">
                <p className="apply-kicker">Data Diplomats for Nonprofits</p>
                <h1 ref={heading} tabIndex={-1}>Grant application</h1>
                <p>The 48-hour pro bono engagement focuses on one technical problem.</p>
                <p>Open to U.S. 501(c)(3)s and fiscally sponsored projects.<span className="apply-mobile-grant-terms"> Get up to $5,000 in pro bono services, not cash.</span></p>
                <button type="button" className="apply-primary" onClick={() => move(steps[0].id)}>Start application <span aria-hidden="true">→</span></button>
                <p className="apply-muted">One question at a time. You can go back or edit answers before sending.</p>
              </div>
            </section>
          ) : screen === 'complete' ? (
            <section className="apply-content apply-complete">
              <div className="apply-column">
                <p className="apply-kicker">Application sent</p>
                <h1 ref={heading} tabIndex={-1}>Thank you</h1>
                <p>Your application was sent. We’ll review it and email you about next steps.</p>
                <p>Questions? Email <a href="mailto:dssgnyc@gmail.com">dssgnyc@gmail.com</a>.</p>
                <Link className="apply-primary" to={GRANT_PATH}>Back to the grant <span aria-hidden="true">→</span></Link>
              </div>
            </section>
          ) : (
            <form className="apply-content" onSubmit={submit} noValidate>
              <div className="apply-progress apply-column">
                <span id="apply-progress-label">{step ? `${step.followUp ? 'Follow-up to question' : 'Question'} ${step.number} of ${questionCount}` : 'All questions complete'}</span>
                <progress aria-labelledby="apply-progress-label" value={step ? step.number - 1 + Number(step.followUp ?? false) : questionCount} max={questionCount} />
              </div>
              {/* Only this part scrolls, so the panel and its buttons never move. */}
              <div className="apply-body" key={screen} ref={body}>
                {step ? (
                  <div className="apply-field apply-column">
                    <div className="apply-question-type">
                      <span>{step.number <= 9 ? 'Your organization' : 'Your project'}</span>
                      <span>{step.optional ? 'Optional' : 'Required'}</span>
                    </div>
                    <h1 id="apply-question" tabIndex={-1} ref={heading} aria-describedby="apply-progress-label">{step.title}</h1>
                    {step.help && <p className="apply-help" id="apply-help">{step.help}</p>}
                    {input}
                  </div>
                ) : (
                  <div className="apply-review apply-column">
                    <h1 tabIndex={-1} ref={heading}>Review your answers</h1>
                    <p>Check your answers before sending. You can edit any answer.</p>
                    <dl>{steps.map(({ id, title }) => {
                      const value = answers[id];
                      return <div className="apply-review-row" key={id}>
                        <dt>{title}</dt>
                        <dd>{Array.isArray(value) ? value.join(', ') : (value || 'Not answered')}</dd>
                        <button type="button" className="apply-edit" id={`apply-edit-${id}`} aria-label={`Edit: ${title}`} onClick={() => edit(id)}>Edit</button>
                      </div>;
                    })}</dl>
                    <Recaptcha siteKey={RECAPTCHA_SITE_KEY} onChange={(response) => { captcha.current.response = response; setError(''); }} onReady={() => { captcha.current.timestamp = Date.now(); }} />
                  </div>
                )}
              </div>
              <div className="apply-footer">
                <div className="apply-column">
                  {error && <p className="apply-error" id="apply-error" role="alert">{error}</p>}
                  <div className="apply-actions">
                    <button type="button" className="apply-secondary" onClick={back}><span aria-hidden="true">←</span> {editMode ? 'Cancel edit' : 'Back'}</button>
                    <button type="submit" className="apply-primary" disabled={sending}>
                      {step ? (editMode ? (step.id === 'deliverables' && answers.deliverables?.includes('Other') && !answers.otherDeliverable?.trim() ? 'Continue' : 'Save answer') : (step.optional && !answers[step.id]?.trim() ? 'Skip for now' : 'Continue')) : (sending ? 'Sending' : 'Send application')} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
          <footer className="apply-panel-footer">
            <span>Don’t share confidential client data.</span>
            <Link to="/privacy">Privacy policy</Link>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default GrantApplication;
