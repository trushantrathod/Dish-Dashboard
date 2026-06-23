import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

interface CountUpProps {
  value: number;
}

export const CountUp = ({ value }: CountUpProps) => {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      previousValue.current = value;
      return;
    }

    const controls = animate(previousValue.current, value, {
      duration: 0.7,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.round(latest))
    });

    previousValue.current = value;

    return () => controls.stop();
  }, [prefersReducedMotion, value]);

  return <>{displayValue}</>;
};
