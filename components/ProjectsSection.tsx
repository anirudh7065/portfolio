import ProjectCard from "@/components/ProjectCard";
import { fetchData } from "@/lib/fetchdata";

type Project = {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  description: string;
  live?: string;
  sources?: string;
  stack: string[];
};

const ProjectsSection = async ({
  headingLevel = "h1",
}: {
  headingLevel?: "h1" | "h2";
}) => {
  const Heading = headingLevel;
  const projects = await fetchData<Project[]>("/api/projects");

  return (
    <section className="flex justify-center flex-col h-auto">
      <Heading className="font-extrabold text-4xl mt-2 mb-2 text-center dark:text-[#FFF15C]">
        Projects
      </Heading>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-10 gap-6 place-items-start justify-items-center w-[95%] mx-auto my-10 scroll-smooth">
        {projects.map((item) => (
          <ProjectCard
            key={item.title}
            imgUrl={item.src}
            title={item.title}
            subtitle={item.subtitle}
            desc={item.description}
            live={item?.live || ""}
            sources={item?.sources || ""}
            stack={item.stack}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
