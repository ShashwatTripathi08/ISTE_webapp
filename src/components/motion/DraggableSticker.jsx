import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useCursorBind } from '../../context/CursorContext';

/**
 * Grab, drag and TOSS. Inertia + elastic bounce inside the container bounds.
 *
 * Usage:
 *   const stageRef = useRef(null);
 *   <section ref={stageRef} className="relative overflow-hidden">
 *     <DraggableSticker constraintsRef={stageRef} className="left-[6%] top-[22%]" rotate={-8}>
 *       <StickerYear />
 *     </DraggableSticker>
 *   </section>
 *
 * `className` positions the sticker (absolute by default). Works on touch.
 */
export default function DraggableSticker({
  children,
  constraintsRef,
  className = '',
  rotate = 0,
  delay = 0,
  onFirstGrab,
}) {
  const [dragging, setDragging] = useState(false);
  const [grabbed, setGrabbed] = useState(false);
  const reduce = useReducedMotion();
  const bind = useCursorBind('drag');

  return (
    <motion.div
      {...bind}
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.4}
      dragMomentum
      dragTransition={{ bounceStiffness: 380, bounceDamping: 14, power: 0.4, timeConstant: 260 }}
      whileDrag={{ scale: 1.15, rotate: rotate + 8 }}
      whileHover={{ scale: 1.08 }}
      initial={{ scale: 0, rotate: rotate - 40, opacity: 0 }}
      animate={{
        scale: 1,
        rotate,
        opacity: 1,
        transition: { type: 'spring', stiffness: 260, damping: 14, delay },
      }}
      onDragStart={() => {
        setDragging(true);
        if (!grabbed) {
          setGrabbed(true);
          if (onFirstGrab) onFirstGrab();
        }
      }}
      onDragEnd={() => setDragging(false)}
      className={`absolute cursor-grab select-none active:cursor-grabbing ${className}`}
      style={{ touchAction: 'none', zIndex: dragging ? 50 : 10 }}
    >
      <motion.div
        animate={
          reduce || dragging
            ? { y: 0 }
            : { y: [0, -8, 0] }
        }
        transition={
          reduce || dragging
            ? { duration: 0.2 }
            : { duration: 3 + (delay % 2), repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}