import { Warp } from '@paper-design/shaders-react';

export default function HeroBackground() {
  return (
    <div className="shader-fade-in absolute inset-0 h-full w-full">
      <Warp
        speed={1}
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
