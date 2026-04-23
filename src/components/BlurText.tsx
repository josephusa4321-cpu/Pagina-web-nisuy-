import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
}

export const BlurText = ({
  text,
  delay = 200,
  className = "",
  animateBy = "words",
}: BlurTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const elements = animateBy === "words" ? text.split(" ") : text.split("");

  return (
    <div ref={ref} className={className}>
      {elements.map((element, i) => (
        <motion.span
          key={i}
          initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
          animate={
            isInView
              ? {
                  filter: ["blur(10px)", "blur(5px)", "blur(0px)"],
                  opacity: [0, 0.5, 1],
                  y: [50, -5, 0],
                }
              : {}
          }
          transition={{
            duration: 0.7,
            delay: (delay + i * 100) / 1000,
            times: [0, 0.5, 1],
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {element}
          {animateBy === "words" && i !== elements.length - 1 && "\u00A0"}
        </motion.span>
      ))}
    </div>
  );
};
