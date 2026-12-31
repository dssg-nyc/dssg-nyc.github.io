import AutoplayVideo from './AutoplayVideo';
import './ImpactVideo.css';

const ImpactVideo = () => (
  <section className="impact-video" aria-label="The Data Diplomats impact model video">
    <AutoplayVideo src="/images/impact-model.mp4" poster="/images/impact-model-poster.jpg" />
  </section>
);

export default ImpactVideo;
