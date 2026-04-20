import { useRef, useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue } from 'framer-motion';

const Outer = styled.section`
  position: relative;
  height: 500vh;
  background: ${({ theme }) => theme.bgAlt};
`;

const Sticky = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
`;

const Track = styled(motion.div)`
  display: flex;
  gap: 32px;
  padding: 0 8vw;
  will-change: transform;
`;

const Heading = styled.div`
  position: absolute;
  top: 8vh;
  left: 8vw;
  z-index: 5;
  pointer-events: none;
`;

const Eyebrow = styled.div`
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 12px;
`;

const Title = styled.h2`
  font-size: clamp(2rem, 4.5vw, 4rem);
  letter-spacing: -0.04em;
  color: ${({ theme }) => theme.text};
`;

const Card = styled(motion.div)`
  flex-shrink: 0;
  width: clamp(280px, 32vw, 460px);
  height: clamp(380px, 60vh, 560px);
  border-radius: 24px;
  background: ${({ $bg }) => $bg};
  padding: 36px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  color: #fff;
  box-shadow: 0 40px 80px rgba(0,0,0,0.35);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 60%);
    pointer-events: none;
  }
`;

const CardNum = styled.div`
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  opacity: 0.7;
`;

const CardLabel = styled.div`
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  opacity: 0.7;
  margin-bottom: 8px;
`;

const CardTitle = styled.h3`
  font-size: clamp(1.6rem, 2.5vw, 2.4rem);
  line-height: 1.05;
  margin-bottom: 14px;
`;

const CardDesc = styled.p`
  font-size: 0.9rem;
  line-height: 1.55;
  opacity: 0.85;
  max-width: 320px;
`;

const Progress = styled.div`
  position: absolute;
  bottom: 36px;
  left: 8vw;
  right: 8vw;
  height: 1px;
  background: ${({ theme }) => theme.border};
  z-index: 4;
`;

const Bar = styled(motion.div)`
  height: 100%;
  background: ${({ theme }) => theme.text};
  transform-origin: left;
`;

const SKILLS = [
  { num: '01', label: 'Motion', title: 'GSAP & Framer', desc: 'Choreographed timelines, scroll-driven sequences and cinematic page transitions.', bg: 'linear-gradient(135deg, #ff4500, #ff8c1a)' },
  { num: '02', label: 'Generative', title: 'Particles & Canvas', desc: 'Custom particle systems, flow fields and interactive WebGL backgrounds.', bg: 'linear-gradient(135deg, #9d4edd, #5a189a)' },
  { num: '03', label: 'Interaction', title: 'Magnetic UI', desc: 'Custom cursors, magnetic buttons and micro-interactions that feel alive.', bg: 'linear-gradient(135deg, #00d9ff, #0066ff)' },
  { num: '04', label: 'Performance', title: '60 FPS Always', desc: 'requestAnimationFrame, GPU-accelerated transforms, render budget discipline.', bg: 'linear-gradient(135deg, #06b35e, #0a7a3f)' },
  { num: '05', label: 'Type', title: 'Variable Fonts', desc: 'Animated typographic systems, kinetic letters and split-text reveals.', bg: 'linear-gradient(135deg, #ffb700, #ff7a00)' },
  { num: '06', label: 'Craft', title: 'Pixel-perfect', desc: 'Obsessive attention to spacing, easing curves and motion details.', bg: 'linear-gradient(135deg, #1a1a1a, #4a4a4a)' },
];

export default function HorizontalSkills() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const x = useMotionValue(0);
  const barScale = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const tiltZ = useMotionValue(0);

  // mutable refs (avoid stale closure)
  const targetX = useRef(0);
  const currentX = useRef(0);
  const targetTilt = useRef(0);
  const currentTilt = useRef(0);

  useEffect(() => {
    let raf;
    let prevTargetX = 0;
    let lastTime = performance.now();

    const compute = () => {
      const sec = sectionRef.current;
      const track = trackRef.current;
      if (!sec || !track) return;

      const rect = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth);
      targetX.current = -progress * maxTranslate;
      barScale.set(progress);
    };

    // Apply target directly on scroll (no smoothing — instant + reliable)
    const apply = () => {
      compute();
      const dx = targetX.current - prevTargetX;
      prevTargetX = targetX.current;
      targetTilt.current = Math.max(-25, Math.min(25, dx * 0.4));
      x.set(targetX.current);
    };

    // Smooth tilt decay via rAF (best-effort, ok if it doesn't run)
    const tick = () => {
      currentTilt.current += (targetTilt.current - currentTilt.current) * 0.15;
      targetTilt.current *= 0.92;
      tiltY.set(currentTilt.current);
      tiltZ.set(currentTilt.current * 0.15);
      raf = requestAnimationFrame(tick);
    };

    apply();
    raf = requestAnimationFrame(tick);

    window.addEventListener('scroll', apply, { passive: true });
    window.addEventListener('resize', apply);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', apply);
      window.removeEventListener('resize', apply);
    };
  }, [x, barScale, tiltY, tiltZ]);

  return (
    <Outer ref={sectionRef}>
      <Sticky>
        <Heading>
          <Eyebrow>What I do</Eyebrow>
          <Title>Skills in motion</Title>
        </Heading>

        <Track ref={trackRef} style={{ x }}>
          {SKILLS.map((s) => (
            <Card
              key={s.num}
              $bg={s.bg}
              style={{ rotateY: tiltY, rotateZ: tiltZ }}
              data-cursor="hover"
            >
              <div>
                <CardNum>{s.num} / 06</CardNum>
              </div>
              <div>
                <CardLabel>{s.label}</CardLabel>
                <CardTitle>{s.title}</CardTitle>
                <CardDesc>{s.desc}</CardDesc>
              </div>
            </Card>
          ))}
        </Track>

        <Progress>
          <Bar style={{ scaleX: barScale }} />
        </Progress>
      </Sticky>
    </Outer>
  );
}
