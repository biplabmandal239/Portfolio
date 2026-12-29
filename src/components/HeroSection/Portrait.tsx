import { useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { SiReact, SiTypescript, SiJavascript, SiRedux } from 'react-icons/si';
import './portrait.css';

const technologies = [
  { name: 'React', Icon: SiReact },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Redux', Icon: SiRedux },
  { name: 'JavaScript', Icon: SiJavascript }
];

// Draw two sets of nested contours once. Only their containing layers rotate.
function contour(index: number, lobes: number) {
  const points = [];
  for (let step = 0; step < 180; step++) {
    const angle = (step * Math.PI) / 90;
    const radius =
      183 +
      2.1 * index +
      17 * Math.sin(lobes * angle + index * 0.16) +
      9 * Math.cos(2 * angle - index * 0.08);
    points.push(
      (radius * Math.cos(angle)).toFixed(1) + ',' + (radius * Math.sin(angle)).toFixed(1)
    );
  }
  return 'M' + points.join(' ') + 'Z';
}

const ribbons = [3, 4].map((lobes) =>
  Array.from({ length: 12 }, (_, index) => contour(index, lobes))
);

const halo = (
  <div className="portrait-halo" aria-hidden="true">
    {ribbons.map((lines, i) => (
      <svg key={i} viewBox="-250 -250 500 500" className="light-ribbon" fill="none">
        <defs>
          <linearGradient id={'ribbon-' + i} x1="0" y1="0" x2="1" y2=".65">
            <stop stopColor={i ? '#9777ff' : '#59e8ff'} />
            <stop offset=".34" stopColor="#5496ff" />
            <stop offset=".65" stopColor="#6760fc" />
            <stop offset="1" stopColor={i ? '#4accff' : '#d289ff'} />
          </linearGradient>
        </defs>
        <g stroke={'url(#ribbon-' + i + ')'} strokeWidth=".95">
          {lines.map((path, j) => (
            <path d={path} key={j} opacity={0.48 - j * 0.032} />
          ))}
        </g>
      </svg>
    ))}
    <div className="light-track">
      <i />
      <i />
    </div>
    <div className="starlight">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  </div>
);

export default function Portrait({ name }: { name: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('offscreen', !entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function shift(event: React.PointerEvent<HTMLDivElement>) {
    if (
      paused ||
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--px', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    element.style.setProperty('--py', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  }

  function reset() {
    stage.current?.style.removeProperty('--px');
    stage.current?.style.removeProperty('--py');
  }

  return (
    <div
      ref={stage}
      className="portrait"
      data-paused={paused}
      onPointerMove={shift}
      onPointerLeave={reset}
    >
      {halo}
      <div className="photo-frame">
        <div className="photo-crop">
          <img src="/biplabmandal.png" draggable={false} alt={name} />
        </div>
      </div>
      <button
        className="motion-control"
        type="button"
        aria-label={paused ? 'Play portrait animation' : 'Pause portrait animation'}
        onClick={() => {
          reset();
          setPaused(!paused);
        }}
      >
        {paused ? <FiPlay /> : <FiPause />}
      </button>
      <div className="tech-layer" aria-hidden="true">
        <div className="tech-orbit">
          {technologies.map(({ name, Icon }) => (
            <div className="tech-slot" key={name}>
              <div className="tech-badge">
                <Icon />
                <span>{name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
