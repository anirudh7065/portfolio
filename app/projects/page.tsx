import type { Metadata } from "next";
import ProjectsSection from "@/components/ProjectsSection";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Projects",
  description: "Full-stack projects built by Abhishek Valsan",
};

const Projects = () => {
  return (
    <main>
      <ProjectsSection />
    </main>
  );
};

export default Projects;
