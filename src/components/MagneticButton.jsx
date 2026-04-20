import { useRef, useEffect, forwardRef } from 'react';
import gsap from 'gsap';
import styled from 'styled-components';

const Btn = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 18px 36px;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  border-radius: 999px;
  background: ${({ $variant, theme }) =>
    $variant === 'ghost' ? 'transparent' : theme.text};
  color: ${({ $variant, theme }) =>
    $variant === 'ghost' ? theme.text : theme.bg};
  border: ${({ $variant, theme }) =>
    $variant === 'ghost' ? `1.5px solid ${theme.text}` : 'none'};
  will-change: transform;
  transition: background 0.3s ease, color 0.3s ease;

  span {
    position: relative;
    z-index: 1;
    display: inline-block;
    will-change: transform;
  }
`;

const MagneticButton = forwardRef(function MagneticButton(
  { children, variant = 'solid', strength = 0.4, ...rest },
  ref
) {
  const btnRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn || window.matchMedia('(hover: none)').matches) return;

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * strength,
        y: y * strength,
        duration: 0.6,
        ease: 'power3.out',
      });
      gsap.to(labelRef.current, {
        x: x * strength * 0.5,
        y: y * strength * 0.5,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    const onLeave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
      gsap.to(labelRef.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    };

    btn.addEventListener('mousemove', onMove);
    btn.addEventListener('mouseleave', onLeave);
    return () => {
      btn.removeEventListener('mousemove', onMove);
      btn.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);

  return (
    <Btn ref={btnRef} $variant={variant} {...rest}>
      <span ref={labelRef}>{children}</span>
    </Btn>
  );
});

export default MagneticButton;
