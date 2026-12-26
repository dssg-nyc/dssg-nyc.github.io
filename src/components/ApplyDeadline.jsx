import { useEffect, useState } from 'react';
import { grantDeadline } from './grantDeadline';

function ApplyDeadline() {
  const [deadline, setDeadline] = useState(grantDeadline);
  // A tab left open over the end of a month picks up the new date.
  useEffect(() => {
    const timer = setInterval(() => setDeadline(grantDeadline()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return <p className="grant-deadline">Apply by <time dateTime={`${deadline.iso}T12:00`}>{deadline.label}</time></p>;
}

export default ApplyDeadline;
