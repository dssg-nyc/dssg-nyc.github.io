import PropTypes from 'prop-types';

export function NeonScene({ compact = false }) {
  return (
    <div className={`neon-scene${compact ? ' neon-scene-compact' : ''}`} aria-hidden="true">
      <div className="neon-sun-wrap">
        <div className="neon-sun">
          {!compact && (
            <>
              <span className="neon-sun-ripple" />
              <span className="neon-sun-etch" />
            </>
          )}
        </div>
      </div>
      <div className="neon-horizon" />
    </div>
  );
}

NeonScene.propTypes = { compact: PropTypes.bool };


const blueprintPath = 'M 0 4 L 106 42 H 360 L 414 17 H 592 L 646 42 H 960 L 1000 20';

export function GrantBlueprintRoute() {
  return (
    <svg className="grant-blueprint-route" viewBox="0 0 1000 58" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="blueprint-route-guide" d={blueprintPath} />
      <path className="blueprint-route-trace" d={blueprintPath} pathLength="1" />
      <ellipse className="blueprint-route-marker" cx="164" cy="42" rx="6" ry="6" />
      <ellipse className="blueprint-route-marker" cx="500" cy="17" rx="6" ry="6" />
      <ellipse className="blueprint-route-marker" cx="836" cy="42" rx="6" ry="6" />
    </svg>
  );
}
