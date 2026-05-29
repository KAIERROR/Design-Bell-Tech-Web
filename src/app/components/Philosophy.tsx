import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import type { LocalizedProps } from '../i18n';

type NarrativeFrameProps = {
  text: string;
  index: number;
  isLast: boolean;
};

function NarrativeFrame({ text, index, isLast }: NarrativeFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start 86%', 'end 14%']
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.4
  });

  const opacity = useTransform(
    smoothProgress,
    [0, 0.22, 0.5, 0.78, 1],
    [0, 0.72, 1, 0.72, 0]
  );

  const y = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isLast ? [44, 0, -40] : [36, 0, -34]
  );

  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isLast ? [0.975, 1.035, 0.985] : [0.985, 1.015, 0.99]
  );

  const color = useTransform(
    smoothProgress,
    [0, 0.18, 0.5, 0.82, 1],
    isLast
      ? ['#D8D2C8', '#8B8276', '#050505', '#8B8276', '#D8D2C8']
      : ['#D0C9BE', '#867D71', '#151515', '#867D71', '#D0C9BE']
  );

  const filter = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    ['blur(2px)', 'blur(0px)', 'blur(2px)']
  );

  return (
    <motion.div
      ref={frameRef}
      style={{ opacity, y, scale, filter }}
      className={isLast ? 'flex min-h-[64vh] items-center justify-center' : 'flex min-h-[54vh] items-center justify-center'}
    >
      <h2
        className={
          index === 1 || index === 2
            ? 'max-w-5xl text-center text-3xl font-bold leading-[1.18] tracking-tight md:text-5xl lg:text-6xl'
            : isLast
            ? 'max-w-5xl whitespace-pre-line text-center text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl'
            : 'max-w-5xl text-center text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl'
        }
        style={{ color }}
      >
        {text}
      </h2>
    </motion.div>
  );
}

export function Philosophy({ language }: LocalizedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const narratives = {
    en: [
      'The AI Era Changes Everything.',
      'More People Can Build Than Ever Before.',
      "But information security and platform infrastructure haven't caught up.",
      "Bell Tech's mission\nis to close that gap."
    ],
    zh: [
      'AI \u6642\u4ee3\u6539\u8b8a\u4e86\u4e00\u5207',
      '\u66f4\u591a\u4eba\u6bd4\u4ee5\u5f80\u66f4\u5bb9\u6613\u5275\u9020\u8edf\u9ad4\u8207\u7522\u54c1',
      '\u4f46\u8cc7\u8a0a\u5b89\u5168\u8207\u5e73\u53f0\u57fa\u790e\u8a2d\u65bd\u5c1a\u672a\u8ddf\u4e0a',
      '\u8c9d\u723e\u79d1\u6280\u7684\u4f7f\u547d\n\u5c31\u662f\u88dc\u4e0a\u9019\u6bb5\u843d\u5dee'
    ]
  }[language];

  return (
    <section ref={containerRef} className="relative bg-gradient-to-b from-[#EFE9DE] to-[#F7F4EE] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="space-y-28 md:space-y-44">
          {narratives.map((text, index) => (
            <NarrativeFrame
              key={text}
              text={text}
              index={index}
              isLast={index === narratives.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
