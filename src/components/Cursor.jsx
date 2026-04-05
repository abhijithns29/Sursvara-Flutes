import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 700, damping: 40 });
  const springY = useSpring(mouseY, { stiffness: 700, damping: 40 });
  const ringSpringX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const ringSpringY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleEnter = () => {
      ringRef.current?.classList.add('is-hovering');
    };
    const handleLeave = () => {
      ringRef.current?.classList.remove('is-hovering');
    };

    window.addEventListener('mousemove', handleMove);

    const interactables = document.querySelectorAll(
      'a, button, .product-card, .hscroll-card, [data-hover]'
    );
    interactables.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: springX, y: springY }}
        ref={dotRef}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringSpringX, y: ringSpringY }}
        ref={ringRef}
      />
    </>
  );
}
