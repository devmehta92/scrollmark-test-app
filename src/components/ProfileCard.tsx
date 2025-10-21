import {
  type CSSProperties,
  useEffect,
  useRef,
  useState
} from 'react';
import type { CreatorProfile } from '../data/mockData';

type ProfileCardProps = {
  profile: CreatorProfile;
};

const MIN_TILE_WIDTH = 80;
const MAX_TILE_WIDTH = 120;
const MAX_VISIBLE_FALLBACK = 4;

const ProfileCard = ({ profile }: ProfileCardProps) => {
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [itemSize, setItemSize] = useState(0);
  const [trackGap, setTrackGap] = useState(0);

  const recalcLayout = () => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const viewportWidth = viewport.clientWidth;
    const computed = getComputedStyle(track);
    const parsedGap = Number.parseFloat(computed.gap || '0');
    const gapValue = Number.isNaN(parsedGap) ? 0 : parsedGap;
    setTrackGap(gapValue);

    const maxPotential = Math.min(
      MAX_VISIBLE_FALLBACK,
      Math.max(profile.gallery.length, 1)
    );
    const rawVisible = Math.floor(
      (viewportWidth + gapValue) / (MIN_TILE_WIDTH + gapValue)
    );
    const calculatedVisible = Math.max(
      1,
      Math.min(maxPotential, rawVisible || 1)
    );

    const gapTotal = gapValue * Math.max(calculatedVisible - 1, 0);
    const baseSize =
      (viewportWidth - gapTotal) / (calculatedVisible || 1) || MIN_TILE_WIDTH;
    const clampedSize = Math.max(
      MIN_TILE_WIDTH,
      Math.min(MAX_TILE_WIDTH, baseSize)
    );

    setVisibleCount(calculatedVisible);
    setItemSize(clampedSize);

    const maxIndex = Math.max(profile.gallery.length - calculatedVisible, 0);
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  };

  useEffect(() => {
    recalcLayout();
    window.addEventListener('resize', recalcLayout);
    return () => window.removeEventListener('resize', recalcLayout);
  }, [profile.gallery.length]);

  const maxIndex = Math.max(profile.gallery.length - visibleCount, 0);
  const canScrollLeft = activeIndex > 0;
  const canScrollRight = activeIndex < maxIndex;

  const positiveMetric = profile.metrics.find((metric) => metric.tone === 'positive');
  const negativeMetric = profile.metrics.find((metric) => metric.tone === 'negative');

  const formatDelta = (value: number) => {
    const fixed = Math.abs(value).toFixed(1);
    return fixed.endsWith('.0') ? fixed.slice(0, -2) : fixed;
  };

  const handleNav = (direction: 'prev' | 'next') => {
    setActiveIndex((prev) => {
      if (direction === 'prev') return Math.max(prev - 1, 0);
      return Math.min(prev + 1, maxIndex);
    });
  };

  const handleImageLoad = () => recalcLayout();
  const offset = activeIndex * (itemSize + trackGap);
  const trackStyle: CSSProperties = {
    transform: `translateX(-${offset}px)`
  };
  if (itemSize > 0) {
    trackStyle['--gallery-item-size' as string] = `${itemSize}px`;
  }

  return (
    <article className="card profile-card">
      <header className="profile-card__header">
        <div className="profile-card__identity">
          <img
            alt={`${profile.name} avatar`}
            className="profile-card__avatar"
            src={profile.avatar}
          />
          <div>
            <h2>{profile.name}</h2>
            <span className="profile-card__title">{profile.title}</span>
            <div className="profile-card__tags">
              {profile.categories.map((category) => (
                <span
                  className="accent-chip"
                  key={category.id}
                  style={
                    { ['--chip-color' as string]: category.color } as CSSProperties
                  }
                >
                  {category.label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="profile-card__header-actions">
          <button type="button" aria-label="View notes">
            📝
          </button>
          <button type="button" aria-label="Open settings">
            ⚙️
          </button>
        </div>
      </header>

      <div className="profile-card__stats">
        <div className="profile-card__pill profile-card__pill--followers">
          <span aria-hidden="true" className="profile-card__pill-icon">
            <svg
              fill="none"
              height="18"
              viewBox="0 0 24 24"
              width="18"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 12C14.4853 12 16.5 9.98528 16.5 7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5C7.5 9.98528 9.51472 12 12 12Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
              <path
                d="M4.5 21C4.5 17.6863 7.18629 15 10.5 15H13.5C16.8137 15 19.5 17.6863 19.5 21"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
            </svg>
          </span>
          <div className="profile-card__pill-body">
            <span className="profile-card__pill-label">{profile.followers}</span>
            {positiveMetric && (
              <span className="profile-card__pill-trend profile-card__pill-trend--positive">
                {positiveMetric.label}
              </span>
            )}
          </div>
        </div>
        {negativeMetric && (
          <div className="profile-card__pill profile-card__pill--negative">
            <span aria-hidden="true" className="profile-card__pill-icon profile-card__pill-icon--negative">
              <svg
                fill="none"
                height="18"
                viewBox="0 0 24 24"
                width="18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 9L10 13L12.5 10.5L18 16"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
            <div className="profile-card__pill-body">
              <span className="profile-card__pill-label profile-card__pill-label--danger">
                -{formatDelta(negativeMetric.delta)}%
              </span>
              <span className="profile-card__pill-trend profile-card__pill-trend--negative">
                {negativeMetric.label}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="profile-card__gallery" aria-label="Recent content gallery">
        <div className="profile-card__gallery-viewport" ref={viewportRef}>
          <div className="profile-card__gallery-track" ref={trackRef} style={trackStyle}>
            {profile.gallery.map((image, index) => (
              <figure className="profile-card__gallery-item" key={image}>
                <img alt={`Gallery item ${index + 1}`} onLoad={handleImageLoad} src={image} />
              </figure>
            ))}
          </div>
        </div>
        <div
          className="profile-card__gallery-overlay profile-card__gallery-overlay--left"
          data-active={canScrollLeft}
        >
          <button
            aria-label="View previous content"
            className="profile-card__gallery-button"
            data-direction="prev"
            disabled={!canScrollLeft}
            onClick={() => handleNav('prev')}
            type="button"
          >
            ‹
          </button>
        </div>
        <div
          className="profile-card__gallery-overlay profile-card__gallery-overlay--right"
          data-active={canScrollRight}
        >
          <button
            aria-label="View more content"
            className="profile-card__gallery-button"
            data-direction="next"
            disabled={!canScrollRight}
            onClick={() => handleNav('next')}
            type="button"
          >
            ›
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProfileCard;
