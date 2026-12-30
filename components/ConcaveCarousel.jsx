import React, { useEffect, useRef, useState } from 'react';
import './ConcaveCarousel.css';

const wrapDistance = (distance, length) => {
  const half = length / 2;
  return ((distance + half) % length + length) % length - half;
};

export default function ConcaveCarousel({ items, className = '', startIndex, speed = 0.1 }) {
  const count = items.length;
  const initialIndex = startIndex ?? Math.floor(count / 2);
  const [offset, setOffset] = useState(initialIndex);
  const [viewportWidth, setViewportWidth] = useState(() => typeof window === 'undefined' ? 1280 : window.innerWidth);
  const offsetRef = useRef(initialIndex);
  const targetRef = useRef(initialIndex);
  const pointerXRef = useRef(0);
  const draggingRef = useRef(false);
  const hoveringRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const resize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    let frame = 0;
    let previousTime = 0;
    const tick = (now) => {
      const elapsed = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
      previousTime = now;
      if (!hoveringRef.current && !draggingRef.current) targetRef.current += speed * elapsed;
      const current = offsetRef.current;
      const distance = targetRef.current - current;
      const next = Math.abs(distance) < 0.0005 ? targetRef.current : current + distance * Math.min(1, elapsed * 10);
      offsetRef.current = next;
      setOffset(next);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [speed]);

  const radius = viewportWidth <= 760 ? Math.max(140, viewportWidth * 0.53) : 440;
  const angleStep = viewportWidth <= 760 ? 14 : 20.5;

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    draggingRef.current = true;
    hoveringRef.current = true;
    pointerXRef.current = event.clientX;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    const delta = event.clientX - pointerXRef.current;
    pointerXRef.current = event.clientX;
    targetRef.current -= delta / (viewportWidth <= 760 ? 66 : 150);
  };

  const handlePointerUp = (event) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    targetRef.current = Math.round(targetRef.current);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const handleWheel = (event) => {
    event.preventDefault();
    const movement = event.deltaX || event.deltaY;
    targetRef.current += Math.sign(movement) * 0.55;
  };

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    targetRef.current += event.key === 'ArrowRight' ? 1 : -1;
  };

  return (
    <div
      className={`concave-carousel ${dragging ? 'is-dragging' : ''} ${className}`}
      role="region"
      aria-label="首屏作品弧形画廊，可拖拽或使用方向键切换"
      tabIndex={0}
      onPointerEnter={() => { hoveringRef.current = true; }}
      onPointerLeave={() => { hoveringRef.current = false; }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
    >
      <div className="concave-stage" style={{ '--wall-radius': `${radius}px` }}>
        {items.map((item, index) => {
          const relative = wrapDistance(index - offset, count);
          const angle = relative * angleStep;
          const edgeFade = Math.abs(relative) / Math.max(1, count / 2);
          return (
            <article
              className="concave-panel"
              key={`${item.src}-${index}`}
              style={{
                '--panel-angle': `${angle}deg`,
                '--panel-opacity': 1 - edgeFade * 0.14,
                '--panel-layer': Math.round(100 - edgeFade * 20),
              }}
              aria-label={item.alt}
            >
              <img src={item.src} alt={item.alt} draggable="false" />
            </article>
          );
        })}
      </div>
    </div>
  );
}
