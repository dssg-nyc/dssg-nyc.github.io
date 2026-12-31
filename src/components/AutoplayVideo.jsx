import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

// Plays muted once at least half of the video is on screen and pauses when it
// leaves. A viewer's own pause is respected. Reduced motion: never autoplays.
const AutoplayVideo = ({ src, poster }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    video.muted = true;
    let pausedByScroll = false;
    let pausedByViewer = false;
    const onPause = () => {
      if (pausedByScroll) pausedByScroll = false;
      else if (!video.ended) pausedByViewer = true;
    };
    const onPlay = () => { pausedByViewer = false; };
    video.addEventListener('pause', onPause);
    video.addEventListener('play', onPlay);

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5) {
        if (!pausedByViewer && !video.ended) video.play()?.catch(() => {});
      } else if (!video.paused) {
        pausedByScroll = true;
        video.pause();
      }
    }, { threshold: [0, 0.5] });
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener('pause', onPause);
      video.removeEventListener('play', onPlay);
    };
  }, []);

  return (
    <video ref={ref} controls muted playsInline preload="metadata" poster={poster} width="1920" height="1080">
      <source src={src} type="video/mp4" />
      <a href={src}>Download the video</a>
    </video>
  );
};

AutoplayVideo.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string.isRequired,
};

export default AutoplayVideo;
