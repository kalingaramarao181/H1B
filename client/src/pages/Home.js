import React from "react";
import "./styles/home.css";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ProcessSection from "../components/ProcessSection";
import FeaturesSection from "../components/FeaturesSection";
import JobsPreview from "../components/JobsPreview";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="home-container">
      <Navbar />
      <HeroSection />
      <JobsPreview />
      <ProcessSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;