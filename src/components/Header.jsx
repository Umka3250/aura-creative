import styled from 'styled-components';

const Wrap = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 32px;
  mix-blend-mode: difference;
  color: #f4f4f0;
`;

const Logo = styled.div`
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: -0.02em;

  span { opacity: 0.5; }
`;

const Nav = styled.nav`
  display: flex;
  gap: 28px;
  font-size: 0.85rem;
  font-weight: 500;

  @media (max-width: 600px) { display: none; }

  a {
    position: relative;
    transition: opacity 0.2s;
    &:hover { opacity: 0.6; }
  }
`;

export default function Header() {
  return (
    <Wrap>
      <Logo>aura<span>/creative</span></Logo>
      <Nav>
        <a href="#hero">Work</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </Nav>
    </Wrap>
  );
}
