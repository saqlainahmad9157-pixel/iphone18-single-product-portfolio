import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function PhoneStage({ finish, compact = false }) {
  const reduceMotion = useReducedMotion();
  const [displayedSrc, setDisplayedSrc] = useState(finish?.image);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (!finish?.image) return undefined;

    let cancelled = false;
    const candidates = finish.fallbackImage && finish.fallbackImage !== finish.image
      ? [finish.image, finish.fallbackImage]
      : [finish.image];

    function loadCandidate(index) {
      if (cancelled) return;
      if (index >= candidates.length) {
        setLoadFailed(true);
        console.error('[PhoneStage] Failed to load product SVG:', candidates);
        return;
      }

      const candidate = candidates[index];
      const image = new Image();
      image.onload = () => {
        if (cancelled) return;
        setDisplayedSrc(candidate);
        setLoadFailed(false);
      };
      image.onerror = () => {
        if (cancelled) return;
        console.error('[PhoneStage] Failed to load product SVG:', candidate);
        loadCandidate(index + 1);
      };
      image.src = candidate;
    }

    loadCandidate(0);
    return () => {
      cancelled = true;
    };
  }, [finish?.image, finish?.fallbackImage]);

  if (!finish) return null;

  return (
    <div className={compact ? 'phone-stage phone-stage-compact' : 'phone-stage'} style={{ '--finish-accent': finish.hex }}>
      <div className="phone-aura" />
      {loadFailed ? (
        <div className="phone-render-fallback" role="img" aria-label={`Product render unavailable for ${finish.modelName || 'iPhone 18 Pro'} in ${finish.name}`}>
          <span>{finish.modelName || 'iPhone 18 Pro'}</span>
          <small>{finish.name} render unavailable</small>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.img
            key={`${finish.id}-${finish.modelName || 'product'}-${displayedSrc}`}
            className="phone-render"
            src={displayedSrc}
            alt={`Illustrative ${finish.modelName || 'iPhone 18 Pro'} in ${finish.name}; not an official Apple product render`}
            initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.2, 0.75, 0.2, 1] }}
            onError={event => console.error('[PhoneStage] Rendered image failed:', event.currentTarget.currentSrc || displayedSrc)}
          />
        </AnimatePresence>
      )}
      {compact && <span className="phone-caption">{finish.modelName || 'iPhone 18 Pro'} · {finish.name}</span>}
    </div>
  );
}
