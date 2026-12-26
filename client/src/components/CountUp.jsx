import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "motion/react";

function CountUp({ value, decimals = 0 }) {
  const [display, setDisplay] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const controls = animate(0, value, {
      duration: reduce ? 0 : 1.2,
      ease: "easeOut",
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <span>{display.toFixed(decimals)}</span>;
}

export default CountUp;
