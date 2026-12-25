import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { APPLICATION_OPEN, FALLBACK_APPLY_URL } from './grantPath';

const ApplyLink = ({ children, ...rest }) => (APPLICATION_OPEN
  ? <Link to="/apply" {...rest}>{children}</Link>
  : <a href={FALLBACK_APPLY_URL} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>);

ApplyLink.propTypes = { children: PropTypes.node.isRequired };

export default ApplyLink;
