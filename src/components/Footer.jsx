import styled from 'styled-components';
import MagneticButton from './MagneticButton';

const Section = styled.section`
  position: relative;
  min-height: 80vh;
  background: ${({ theme }) => theme.bg};
  padding: 120px 32px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const Inner = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  width: 100%;
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Eyebrow = styled.div`
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 28px;
`;

const Title = styled.h2`
  font-size: clamp(3rem, 11vw, 10rem);
  letter-spacing: -0.05em;
  line-height: 0.95;
  margin-bottom: 48px;
  font-style: italic;

  em {
    font-style: normal;
    background: linear-gradient(110deg, #ff4500, #ffb700);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Bottom = styled.div`
  max-width: 1320px;
  margin: 80px auto 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.textMuted};
  letter-spacing: 0.05em;
  border-top: 1px solid ${({ theme }) => theme.border};
  padding-top: 32px;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 24px;
  a { transition: color 0.2s; &:hover { color: ${({ theme }) => theme.text}; } }
`;

export default function Footer() {
  return (
    <Section id="contact">
      <Inner>
        <Eyebrow>Let's collaborate</Eyebrow>
        <Title>Got an <em>idea?</em></Title>
        <MagneticButton strength={0.5}>hello@aura.studio →</MagneticButton>
      </Inner>
      <Bottom>
        <div>© 2025 Aura Creative</div>
        <Socials>
          <a href="#" data-cursor="hover">Twitter</a>
          <a href="#" data-cursor="hover">Dribbble</a>
          <a href="#" data-cursor="hover">GitHub</a>
        </Socials>
      </Bottom>
    </Section>
  );
}
