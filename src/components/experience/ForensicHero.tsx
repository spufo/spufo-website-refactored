import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  motion,
  useAnimationControls,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLayoutEffect, useRef, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { useExperienceCopy } from "./content";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export default function ForensicHero() {
  const { hero } = useExperienceCopy();
  const section = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const entrance = useAnimationControls();

  useLayoutEffect(() => {
    if (reducedMotion) {
      entrance.stop();
      entrance.set("visible");
    } else {
      void entrance.start("visible");
    }
  }, [entrance, reducedMotion]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const visible = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 260, damping: 32 });
  const y = useSpring(pointerY, { stiffness: 260, damping: 32 });
  const lensOpacity = useSpring(visible, { stiffness: 180, damping: 24 });
  const clipPath = useMotionTemplate`circle(112px at ${x}px ${y}px)`;
  const transformOrigin = useMotionTemplate`${x}px ${y}px`;
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 0.9], [0, -65]);

  function inspect(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - bounds.left;
    const localY = event.clientY - bounds.top;
    pointerX.set(localX);
    pointerY.set(localY);
    visible.set(
      localX > bounds.width * 0.48 && localY < bounds.height - 100 ? 1 : 0,
    );
  }

  return (
    <section
      ref={section}
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={inspect}
      onPointerLeave={() => visible.set(0)}
    >
      <motion.div
        className="hero-art"
        aria-hidden="true"
        style={{ y: reducedMotion ? 0 : imageY }}
      >
        <img
          src="/assets/experience/trace-hero.webp"
          alt=""
          width="1536"
          height="1024"
          fetchPriority="high"
        />
      </motion.div>
      {!reducedMotion && (
        <motion.div
          className="hero-lens"
          aria-hidden="true"
          style={{ clipPath, opacity: lensOpacity }}
        >
          <motion.img
            src="/assets/experience/trace-hero.webp"
            alt=""
            width="1536"
            height="1024"
            style={{ transformOrigin, scale: 1.45 }}
          />
        </motion.div>
      )}
      {!reducedMotion && (
        <motion.div
          className="lens-reticle"
          aria-hidden="true"
          style={{ left: x, top: y, opacity: lensOpacity }}
        >
          <span className="lens-crosshair">+</span>
          <span className="lens-label">SPUFO / 1.45×</span>
        </motion.div>
      )}
      <motion.div
        className="hero-content"
        initial={reducedMotion ? false : "hidden"}
        animate={entrance}
        style={{
          y: reducedMotion ? 0 : contentY,
        }}
      >
        <motion.p
          className="eyebrow"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
        >
          <span className="status-dot" />
          {hero.eyebrow}
        </motion.p>
        <h1 id="hero-title">
          <span className="hero-line">
            <motion.span
              variants={{ hidden: { y: "110%" }, visible: { y: 0 } }}
              transition={{
                duration: reducedMotion ? 0 : 1.1,
                ease: [0.16, 1, 0.3, 1],
                delay: reducedMotion ? 0 : 0.08,
              }}
            >
              {hero.line1}
            </motion.span>
          </span>
          <span className="hero-line">
            <motion.span
              variants={{ hidden: { y: "110%" }, visible: { y: 0 } }}
              transition={{
                duration: reducedMotion ? 0 : 1.15,
                ease: [0.16, 1, 0.3, 1],
                delay: reducedMotion ? 0 : 0.18,
              }}
            >
              {hero.line2} <em>{hero.accent}</em>
            </motion.span>
          </span>
        </h1>
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{
            delay: reducedMotion ? 0 : 0.35,
            duration: reducedMotion ? 0 : 0.8,
          }}
        >
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <Link className="button button-orange" to="/contact">
              {hero.cta}
              <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" to="/#workflow">
              <span className="circle-icon">
                <ArrowDown size={16} />
              </span>
              {hero.secondary}
            </Link>
          </div>
        </motion.div>
      </motion.div>
      <div className="hero-coordinate" aria-hidden="true">
        <span className="crosshair">+</span>
        <span>
          {hero.annotation1}
          <br />
          {hero.annotation2}
        </span>
      </div>
      <div className="hero-bottom">
        <span>{hero.bottom}</span>
        <Link to="/#platform">
          {hero.scroll}
          <span className="scroll-arrow">
            <ArrowDown size={16} />
          </span>
        </Link>
        <span>
          {hero.swiss}
          <span className="swiss-cross">+</span>
        </span>
      </div>
    </section>
  );
}
