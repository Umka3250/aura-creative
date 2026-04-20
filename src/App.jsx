import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { GlobalStyle } from './styles/GlobalStyle';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import ThemeToggle from './components/ThemeToggle';
import Hero from './components/Hero';
import HorizontalSkills from './components/HorizontalSkills';
import Footer from './components/Footer';

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <ThemeProvider>
      <GlobalStyle />
      <Preloader onDone={() => setReady(true)} />
      <CustomCursor />
      <Header />
      <ThemeToggle />
      <Hero ready={ready} />
      <section id="skills"><HorizontalSkills /></section>
      <Footer />
    </ThemeProvider>
  );
}
