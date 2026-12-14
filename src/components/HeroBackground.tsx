import { useEffect, useState } from 'react';
import { Warp } from '@paper-design/shaders-react';

export default function HeroBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="shader-fade-in absolute inset-0 h-full w-full">
      <Warp
        speed={reducedMotion ? 0 : 0.8}
        scale={1.33}
        softness={0.81}
        proportion={0.52}
        swirl={0.27}
        swirlIterations={12}
        shape="checks"
        distortion={0.25}
        shapeScale={0.1}
        colors={['#C5AB5A', '#9CBA5B', '#DFB569', '#CDD17F', '#B98341']}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
