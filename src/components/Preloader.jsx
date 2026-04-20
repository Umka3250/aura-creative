import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styled from 'styled-components';

const Wrap = styled.div`
  position: fixed;
  inset: 0;
  background: #0a0a0a;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const Counter = styled.div`
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: clamp(8rem, 22vw, 18rem);
  color: #f4f4f0;
  letter-spacing: -0.05em;
  line-height: 1;
`;

const Curtain = styled.div`
  position: absolute;
  inset: 0;
  background: #0a0a0a;
  transform-origin: top;
`;

export default function Preloader({ onDone }) {
  const wrapRef = useRef(null);
  const counterRef = useRef(null);
  const curtainRef = useRef(null);
  const [n, setN] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onDone?.();
      },
    });

    tl.to(obj, {
      v: 100,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => setN(Math.round(obj.v)),
    })
      .to(counterRef.current, { y: -80, opacity: 0, duration: 0.5, ease: 'power3.in' }, '+=0.15')
      .to(curtainRef.current, { scaleY: 0, duration: 0.9, ease: 'expo.inOut' }, '-=0.1');

    return () => tl.kill();
  }, [onDone]);

  if (hidden) return null;

  return (
    <Wrap ref={wrapRef}>
      <Counter ref={counterRef}>{String(n).padStart(2, '0')}</Counter>
      <Curtain ref={curtainRef} />
    </Wrap>
  );
}
