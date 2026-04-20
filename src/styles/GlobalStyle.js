import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&family=Inter:wght@300;400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body { overflow-x: clip; }

  body {
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    transition: background 0.4s ease, color 0.4s ease;
    cursor: none;
  }

  @media (hover: none) {
    body { cursor: auto; }
  }

  h1, h2, h3 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  a, button {
    cursor: none;
    color: inherit;
    text-decoration: none;
    background: none;
    border: none;
    font-family: inherit;
  }

  ::selection {
    background: ${({ theme }) => theme.accent};
    color: #fff;
  }

  /* Reusable container */
  .container-custom {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 32px;
  }
  @media (max-width: 600px) {
    .container-custom { padding: 0 20px; }
  }
`;
