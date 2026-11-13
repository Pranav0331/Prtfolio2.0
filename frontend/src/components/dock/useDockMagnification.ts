import { useRef } from 'react';
import {
  useTransform,
  useSpring,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

interface UseDockMagnificationOptions {
  baseSize?: number;
  maxSize?: number;
  distanceThreshold?: number;
}

export const useDockMagnification = (
  mouseX: MotionValue<number>,
  options: UseDockMagnificationOptions = {}
) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const {
    baseSize = 46,
    maxSize = 68,
    distanceThreshold = 140,
  } = options;

  const distance = useTransform(mouseX, (val) => {
    if (val === Infinity || !ref.current || shouldReduceMotion) {
      return distanceThreshold;
    }

    const bounds = ref.current.getBoundingClientRect();
    const iconCenterX = bounds.x + bounds.width / 2;
    return val - iconCenterX;
  });

  const rawSize = useTransform(distance, [-distanceThreshold, 0, distanceThreshold], [
    baseSize,
    maxSize,
    baseSize,
  ]);

  const size = useSpring(rawSize, {
    mass: 0.1,
    stiffness: 220,
    damping: 15,
  });

  return { ref, size: shouldReduceMotion ? baseSize : size };
};

export default useDockMagnification;

