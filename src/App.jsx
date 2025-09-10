import Header from "./components/header/Header";
import Hero from "./components/hero/Hero"
import About from "./components/about/About"
import Services from "./components/services/Services"
import Guide from "./components/guide/Guide";
import Faqs from "./components/faqs/Faqs";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/footer"
 

function App() {
  return (
    <>
      <Header />
      <Hero/>
      <About/>
      <Services/>
      <Guide/>
      <Faqs/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;
