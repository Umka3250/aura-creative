import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';

const Btn = styled.button`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 100;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  transition: background 0.4s ease, color 0.4s ease, transform 0.3s ease;
  mix-blend-mode: difference;

  &:hover { transform: scale(1.08); }
`;

export default function ThemeToggle() {
  const { mode, toggle } = useTheme();
  return (
    <Btn onClick={toggle} aria-label="Toggle theme" data-cursor="hover">
      {mode === 'dark' ? '☀' : '☾'}
    </Btn>
  );
}
