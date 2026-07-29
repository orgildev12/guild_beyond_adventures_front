import React, { useRef } from 'react';
import { useScroll, motion, useTransform } from "framer-motion";

function Words({ value, overlap = 2.5 }: { value: string; overlap?: number }) {
  const element = useRef(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ["start 0.8", "start 0.3"]
  });

  const words = value.split(" ");
  return (
    <p className='flex flex-wrap justify-center text-center' ref={element}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + (overlap / words.length));
        console.log([start, end]);

        return (
          <Word
            key={index}
            range={[start, end]}
            progress={scrollYProgress}
          >
            {word}
          </Word>
        )
      })}
    </p>
  )
}

function Word({ children, range, progress }: { children: React.ReactNode; range: [number, number]; progress: any }) {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative font-manuale ">
      <span aria-hidden="true" className="absolute inset-0 px-[6px] font-bold text-white opacity-30 text-[36px] z-10">
        {children}
      </span>
      <motion.span
        className="relative px-[6px] py-[12px] font-bold text-white text-[36px] z-20"
        style={{ opacity }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const TextGradientScroll = ({ value }: { value: string }) => {

  return (
    <section className='bg-[#292D32] flex items-center justify-center px-10 py-[150px]'>
      <Words value={value} />
    </section>
  )
}

export default TextGradientScroll;