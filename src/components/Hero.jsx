import { useEffect, useRef, useState, useMemo } from 'react';
import { initParticlesEngine, Particles } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import gsap from 'gsap';
import styled from 'styled-components';
import MagneticButton from './MagneticButton';
import { useTheme } from '../context/ThemeContext';

const Section = styled.section`
  position: relative;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ParticlesWrap = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

const Inner = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  width: 100%;
  padding: 0 32px;
`;

const Eyebrow = styled.div`
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4em;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 28px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  &::before, &::after {
    content: '';
    width: 36px;
    height: 1px;
    background: currentColor;
    opacity: 0.5;
  }
`;

const MaskedH1 = styled.h1`
  font-size: clamp(3rem, 11vw, 11rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 0.95;
  margin: 0 auto 36px;

  span {
    display: inline-block;
    will-change: transform;
    background: linear-gradient(
      110deg,
      #ff4500 0%,
      #ffb700 25%,
      #00d9ff 50%,
      #9d4edd 75%,
      #ff4500 100%
    );
    background-size: 300% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
    animation: shift 8s linear infinite;
  }

  @keyframes shift {
    to { background-position: -300% 0; }
  }
`;

const Sub = styled.p`
  max-width: 620px;
  margin: 0 auto 44px;
  font-size: clamp(0.95rem, 1.2vw, 1.1rem);
  line-height: 1.6;
  color: ${({ theme }) => theme.textMuted};
`;

const Actions = styled.div`
  display: inline-flex;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: center;
`;

const Scroll = styled.div`
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 2;

  &::after {
    content: '';
    width: 1px;
    height: 36px;
    background: currentColor;
    animation: pulse 1.6s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.2; transform: scaleY(0.5); }
    50% { opacity: 1; transform: scaleY(1); }
  }
`;

const MAX_PARTICLES = 140;

export default function Hero({ ready }) {
  const { mode } = useTheme();
  const [engineReady, setEngineReady] = useState(false);
  const titleRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setEngineReady(true));
  }, []);

  const particlesLoaded = async (container) => {
    containerRef.current = container;
  };

  // Trim oldest particles when count exceeds MAX_PARTICLES (after click bursts)
  useEffect(() => {
    const id = setInterval(() => {
      const c = containerRef.current;
      if (!c || !c.particles) return;
      const arr = c.particles.array;
      const excess = arr.length - MAX_PARTICLES;
      if (excess > 0) {
        for (let i = 0; i < excess; i++) {
          c.particles.remove(arr[0]);
        }
      }
    }, 250);
    return () => clearInterval(id);
  }, []);

  // Animate title letters in
  useEffect(() => {
    if (!ready || !titleRef.current) return;
    const letters = titleRef.current.querySelectorAll('span');
    gsap.from(letters, {
      y: 120,
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.06,
    });
  }, [ready]);

  const particleColor = mode === 'dark' ? '#ffffff' : '#0a0a0a';

  const options = useMemo(() => ({
    fullScreen: { enable: false },
    background: { color: 'transparent' },
    fpsLimit: 60,
    detectRetina: true,
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'repulse' },
        onClick: { enable: true, mode: 'push' },
      },
      modes: {
        repulse: { distance: 130, duration: 0.4 },
        push: { quantity: 6 },
      },
    },
    particles: {
      number: {
        value: 80,
        density: { enable: true, area: 900 },
        limit: { mode: 'delete', value: 160 },
      },
      color: { value: particleColor },
      links: {
        enable: true,
        distance: 140,
        color: particleColor,
        opacity: 0.18,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        outModes: { default: 'bounce' },
      },
      opacity: { value: 0.5 },
      size: { value: { min: 1, max: 2.5 } },
    },
  }), [particleColor]);

  const titleChars = 'AURA'.split('').map((c, i) => <span key={i}>{c}</span>);

  return (
    <Section id="hero">
      <ParticlesWrap>
        {engineReady && <Particles id="tsparticles" options={options} particlesLoaded={particlesLoaded} />}
      </ParticlesWrap>

      <Inner>
        <Eyebrow>Creative Studio · Est. 2025</Eyebrow>
        <MaskedH1 ref={titleRef}>{titleChars}</MaskedH1>
        <Sub>
          Generative interfaces, motion design and interactive web experiences
          crafted with obsessive attention to detail.
        </Sub>
        <Actions>
          <MagneticButton>View work →</MagneticButton>
          <MagneticButton variant="ghost">Get in touch</MagneticButton>
        </Actions>
      </Inner>

      <Scroll>scroll</Scroll>
    </Section>
  );
}
