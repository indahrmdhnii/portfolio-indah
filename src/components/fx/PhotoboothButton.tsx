import { icons3d } from '../../assets/icons3d';
import { useLanguage } from '../../contexts/LanguageContext';
import { play } from '../../data/content';

/** Round floating button above the daisy music player: opens FancySnap, my photobooth. */
const PhotoboothButton = () => {
  const { t } = useLanguage();
  const label = t(play.photobooth.fab);
  return (
    <a className="snap-fab" href={play.photobooth.url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <img src={icons3d.camera} alt="" width={40} height={40} />
    </a>
  );
};

export default PhotoboothButton;
