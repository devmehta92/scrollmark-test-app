import { type CSSProperties, type TouchEvent, useMemo, useState } from 'react';
import { highlightSlides } from '../data/mockData';

const SWIPE_THRESHOLD = 40;

const HighlightsCarousel = () => {
  const slides = useMemo(() => highlightSlides, []);
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDelta, setTouchDelta] = useState(0);

  const handleChange = (direction: 'prev' | 'next') => {
    setIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? slides.length - 1 : prev - 1;
      }
      return prev === slides.length - 1 ? 0 : prev + 1;
    });
  };

  const onTouchStart = (evt: TouchEvent<HTMLDivElement>) => {
    setTouchStart(evt.touches[0].clientX);
  };

  const onTouchMove = (evt: TouchEvent<HTMLDivElement>) => {
    if (touchStart === null) return;
    const current = evt.touches[0].clientX;
    setTouchDelta(current - touchStart);
  };

  const onTouchEnd = () => {
    if (Math.abs(touchDelta) > SWIPE_THRESHOLD) {
      handleChange(touchDelta > 0 ? 'prev' : 'next');
    }
    setTouchDelta(0);
    setTouchStart(null);
  };

  return (
    <section className="carousel card" aria-label="Creator highlights">
      <div className="carousel__viewport">
        <div
          className="carousel__track"
          style={{
            transform: `translateX(calc(${index * -100}% + ${touchDelta}px))`
          }}
          onTouchEnd={onTouchEnd}
          onTouchMove={onTouchMove}
          onTouchStart={onTouchStart}
        >
          {slides.map((slide) => (
            <article
              className="carousel__slide"
              key={slide.id}
              style={
                {
                  ['--accent-color' as string]: slide.accent
                } as CSSProperties
              }
            >
              <div className="carousel__eyebrow">{slide.eyebrow}</div>
              <h2 className="carousel__title">{slide.title}</h2>
              <p className="carousel__desc">{slide.description}</p>
              <div className="carousel__footer">
                <span className="carousel__metric">{slide.metric}</span>
                <button className="carousel__cta" type="button">
                  {slide.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="carousel__controls">
        <button
          aria-label="Previous highlight"
          className="carousel__nav-btn"
          onClick={() => handleChange('prev')}
          type="button"
        >
          ‹
        </button>
        <div className="carousel__dots" role="tablist">
          {slides.map((slide, dotIndex) => (
            <button
              aria-label={`View ${slide.eyebrow} highlight`}
              aria-selected={index === dotIndex}
              className="carousel__dot"
              key={slide.id}
              onClick={() => setIndex(dotIndex)}
              role="tab"
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next highlight"
          className="carousel__nav-btn"
          onClick={() => handleChange('next')}
          type="button"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default HighlightsCarousel;
