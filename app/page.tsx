import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Results from "./components/Results";
import CompanyInfo from "./components/CompanyInfo";
import Career from "./components/Career";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Results />
      <CompanyInfo />
      <Career />
      <Contact />
      <Footer />
    </main>
  );
}
