import React from "react";
import Hero from "./components/Hero";
import CredStrip from "./components/CredStrip";
import CaseStudy from "./components/CaseStudy";
import Services from "./components/Services";
import PricingAnchor from "./components/PricingAnchor";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import FeatureStrip from "./components/FeatureStrip";
import Process from "./components/Process";
import CredibilityDetails from "./components/CredibilityDetails";

export default function App() {
  return (
    <div className="bg-bg text-primary">
      <Navbar />
      <Hero />

      <main className="pt-16 space-y-32">
        <CredStrip />
        <CaseStudy />
        <FeatureStrip />
        <Process />
        <Services />
        <CredibilityDetails />
        <PricingAnchor />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
