import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, education, and background of Abhishek Valsan",
};

const About = () => {
  return (
    <main>
      <AboutSection />
    </main>
  );
};

export default About;
