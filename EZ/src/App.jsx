import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import AboutM from "./Components/AboutM";
import Aboutus from "./Components/Aboutus";
import ServiceS from "./Components/ServiceS";
import Portfolio from "./Components/Portfolio";
import ContactMe from "./Components/ContactMe";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <AboutM />
      <Aboutus />
      <ServiceS />
      <Portfolio />
      <ContactMe />
    </div>
  );
}

export default App;
