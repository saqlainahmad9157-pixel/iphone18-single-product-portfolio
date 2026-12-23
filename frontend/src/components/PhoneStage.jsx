import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function PhoneStage({ finish, compact = false }) {
  const reduceMotion = useReducedMotion();
  if (!finish) return null;

  return (
    <div className={compact ? 'phone-stage phone-stage-compact' : 'phone-stage'} style={{ '--finish-accent': finish.hex }}>
      <div className="phone-aura" />
      <AnimatePresence mode="wait">
        <motion.img
          key={finish.id}
          className="phone-render"
          src={finish.image}
          alt={`iPhone 18 concept in ${finish.name}`}
          initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.98 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.2, 0.75, 0.2, 1] }}
        />
      </AnimatePresence>
      {compact && <span className="phone-caption">{finish.name}</span>}
    </div>
  );
}
