import React, { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const FeaturedVideo = ({refForward, ...props }) => {
  const ref = useRef(null);

  const variants = {
    initial: { scale: 1, x: 0, y: 0 },
    animate: { scale: 1.08, x: 0, y: 0 },
  };

  const { scrollYProgress } = useScroll({
    target: refForward,
    layoutEffect: false,
  });

  const [progress, setProgress] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setProgress(value);
  });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="initial"
      animate={progress > 0.5 ? "animate" : "initial"}
      className="relative md:absolute mx-auto md:mx-0 mt-2 md:mt-0 md:top-[45vh] md:left-10 md:translate-x-0 md:translate-y-0 z-30 w-[72vw] md:w-[40vw] max-w-[18rem] md:max-w-[856px] aspect-[3/4] md:aspect-[856/1024] overflow-hidden rounded-2xl md:rounded-3xl"
      style={{
        backgroundColor: "var(--color-bg-alt)",
        border: "1px solid var(--color-border)",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
      }}
      {...props}
    >
      <img
        src="/samarrrrrr.jpeg"
        alt="Samar Rathore — Professional Video Editor from Jaipur, Rajasthan"
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        draggable="false"
        decoding="async"
        loading="lazy"
      />
    </motion.div>
  );
};

export default FeaturedVideo;
