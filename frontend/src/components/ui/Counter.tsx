import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Chiffre qui s'anime de 0 à sa valeur réelle au moment où il entre dans
 * l'écran — même esprit que la barre de progression animée de HEARTH. */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1200, bounce: 0 });
  const [affiche, setAffiche] = useState(0);

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => spring.on("change", (v) => setAffiche(Math.round(v))), [spring]);

  return <motion.span ref={ref}>{affiche}</motion.span>;
}
