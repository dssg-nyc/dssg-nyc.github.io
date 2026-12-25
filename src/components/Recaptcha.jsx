import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

const SCRIPT = 'https://www.google.com/recaptcha/api.js?render=explicit';

// Google reCAPTCHA v2 checkbox, loaded only when an applicant reaches review.
function Recaptcha({ siteKey, onChange, onReady }) {
  const box = useRef(null);
  const handlers = useRef({ onChange, onReady });
  handlers.current = { onChange, onReady };

  useEffect(() => {
    let timer;
    const render = () => {
      if (!window.grecaptcha?.render) {
        timer = window.setTimeout(render, 200);
        return;
      }
      if (!box.current || box.current.childElementCount) return;
      const holder = document.createElement('div');
      box.current.append(holder);
      window.grecaptcha.render(holder, {
        sitekey: siteKey,
        theme: 'dark',
        size: window.innerWidth < 420 ? 'compact' : 'normal',
        callback: (response) => handlers.current.onChange(response),
        'expired-callback': () => handlers.current.onChange(''),
      });
      handlers.current.onReady();
    };
    if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const script = document.createElement('script');
      script.src = SCRIPT;
      script.async = true;
      document.head.append(script);
    }
    render();
    return () => window.clearTimeout(timer);
  }, [siteKey]);

  return <div ref={box} className="apply-captcha" />;
}

Recaptcha.propTypes = {
  siteKey: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onReady: PropTypes.func.isRequired,
};

export default Recaptcha;
