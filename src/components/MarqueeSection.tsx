import { useEffect, useRef, useState } from 'react';
import { marqueeRow1, marqueeRow2 } from '../data/content';

function MarqueeRow({
  images,
  direction,
  offset,
}: {
  images: string[];
  direction: 1 | -1;
  offset: number;
}) {
  const tripled = [...images, ...images, ...images];
  const translateX = direction === 1 ? offset - 200 : -(offset - 200);

  return (
    <div className="overflow-hidden">
      <div
        className="flex gap-3"
        style={{
          transform: `translateX(${translateX}px)`,
          willChange: 'transform',
        }}
      >
        {tripled.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            className="w-[420px] h-[270px] rounded-2xl object-cover flex-shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const value = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(value);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10"
      style={{ overflowX: 'clip' }}
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow images={marqueeRow1} direction={1} offset={offset} />
        <MarqueeRow images={marqueeRow2} direction={-1} offset={offset} />
      </div>
    </section>
  );
}
