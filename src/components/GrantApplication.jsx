import { useLayoutEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { NeonScene } from './GrantHomeMotion';
import { deliverables, limits, organizationTypes, validateApplication } from './grantApplicationFields';
import { applicationFormData, applicationSteps, questionCount } from './grantApplicationSteps';
import { GRANT_PATH } from './grantPath';
import './GrantApplication.css';

const reviewMode = import.meta.env.VITE_GRANT_REVIEW_MODE === 'true';

function GrantApplication() {
  const [screen, setScreen] = useState('intro');
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const heading = useRef(null);
  const beforeEdit = useRef(null);
  const returnToEdit = useRef(null);
  const steps = applicationSteps(answers);
  const index = steps.findIndex(({ id }) => id === screen);
  const step = steps[index];

  useLayoutEffect(() => {
    if (screen === 'review' && returnToEdit.current) {
      const editButton = document.getElementById(`apply-edit-${returnToEdit.current}`);
      returnToEdit.current = null;
      if (editButton) {
        editButton.focus({ preventScroll: true });
        editButton.scrollIntoView({ block: 'center', behavior: 'instant' });
        return;
      }
    }
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [screen]);

  const move = (destination) => {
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
    if (!reviewMode) return;
    const { errors } = validateApplication(applicationFormData(answers));
    if (step) {
      if (errors[step.id]) {
        setError(errors[step.id]);
        event.currentTarget.querySelector(`[name="${step.id}"]`)?.focus({ preventScroll: true });
        return;
      }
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
      setAnswers({});
      move('complete');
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
    ) : step.type === 'organizationType' ? (
      <div className="apply-choices apply-choices-stacked" role="radiogroup" aria-required="true" aria-labelledby="apply-question" aria-describedby={describe}>
        {organizationTypes.map((item) => <label className="apply-choice" key={item}><input name={step.id} type="radio" value={item} checked={answers[step.id] === item} onChange={() => update(step.id, item)} /><span>{item}</span></label>)}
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
      <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
      <Link to={GRANT_PATH} className="apply-exit">← Back to the grant</Link>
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
            {reviewMode && <span className="apply-badge">Preview only</span>}
          </header>
          {screen === 'intro' ? (
            <section className="apply-content apply-welcome">
              <p className="apply-kicker">Data Diplomats for Nonprofits</p>
              <h1 ref={heading} tabIndex={-1}>Grant application</h1>
              <p>Use made-up answers to try the form. The 48-hour pro bono engagement focuses on one technical problem. Nothing is sent or saved in this preview.</p>
              <p>Open to U.S. 501(c)(3)s and fiscally sponsored projects.<span className="apply-mobile-grant-terms"> Get up to $5,000 in pro bono services, not cash.</span></p>
              {reviewMode ? <>
                <button type="button" className="apply-primary" onClick={() => move(steps[0].id)}>Start application <span aria-hidden="true">→</span></button>
                <p className="apply-muted">One question at a time. You can go back or edit answers before finishing.</p>
              </> : <p className="apply-closed" role="status">Applications aren’t open here yet. This page cannot accept submissions.</p>}
            </section>
          ) : screen === 'complete' ? (
            <section className="apply-content apply-complete">
              <p className="apply-kicker">Review complete</p>
              <h1 ref={heading} tabIndex={-1}>Test application passed</h1>
              <p>This was a preview. Nothing was sent or saved.</p>
              <button type="button" className="apply-primary" onClick={() => move(steps[0].id)}>Try another sample <span aria-hidden="true">→</span></button>
            </section>
          ) : reviewMode && (
            <form className="apply-content" onSubmit={submit} noValidate>
              <div className="apply-progress">
                <span id="apply-progress-label">{step ? `${step.followUp ? 'Follow-up to question' : 'Question'} ${step.number} of ${questionCount}` : 'All questions complete'}</span>
                <progress aria-labelledby="apply-progress-label" value={step ? step.number - 1 + Number(step.followUp ?? false) : questionCount} max={questionCount} />
              </div>
              {step ? (
                <div className="apply-field" key={step.id}>
                  <div className="apply-question-type">
                    <span>{step.number <= 8 ? 'Your organization' : 'Your project'}</span>
                    <span>{step.optional ? 'Optional' : 'Required'}</span>
                  </div>
                  <h1 id="apply-question" tabIndex={-1} ref={heading} aria-describedby="apply-progress-label">{step.title}</h1>
                  {step.help && <p className="apply-help" id="apply-help">{step.help}</p>}
                  {input}
                  {error && <p className="apply-error" id="apply-error" role="alert">{error}</p>}
                </div>
              ) : (
                <div className="apply-review">
                  <h1 tabIndex={-1} ref={heading}>Review your answers</h1>
                  <p>Check your answers before running the test. You can edit any answer.</p>
                  <dl>{steps.map(({ id, title }) => {
                    const value = answers[id];
                    return <div className="apply-review-row" key={id}>
                      <dt>{title}</dt>
                      <dd>{Array.isArray(value) ? value.join(', ') : (value || 'Not answered')}</dd>
                      <button type="button" className="apply-edit" id={`apply-edit-${id}`} aria-label={`Edit: ${title}`} onClick={() => edit(id)}>Edit</button>
                    </div>;
                  })}</dl>
                </div>
              )}
              <div className="apply-actions">
                <button type="button" className="apply-secondary" onClick={back}><span aria-hidden="true">←</span> {editMode ? 'Cancel edit' : 'Back'}</button>
                <button type="submit" className="apply-primary">
                  {step ? (editMode ? (step.id === 'deliverables' && answers.deliverables?.includes('Other') && !answers.otherDeliverable?.trim() ? 'Continue' : 'Save answer') : (step.optional && !answers[step.id]?.trim() ? 'Skip for now' : 'Continue')) : 'Test application'} <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          )}
          <footer className="apply-panel-footer">
            <span>{reviewMode ? 'Sample details only. Nothing is sent or saved.' : 'Don’t share confidential client data.'}</span>
            <Link to="/privacy">Privacy policy</Link>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default GrantApplication;
