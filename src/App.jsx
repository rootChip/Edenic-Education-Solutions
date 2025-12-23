import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Offerings from "./components/Offerings.jsx";
import Footer from "./components/Footer.jsx";

const openCalendly = () => {
  window.Calendly.initPopupWidget({
    url: 'https://calendly.com/bakiems/30min'
  });
};

export default function App() {
  return (
    <>
      <Header onBook={openCalendly} />
      <Hero />
      <Offerings />
      <Footer onBook={openCalendly} />
    </>
  );
}
