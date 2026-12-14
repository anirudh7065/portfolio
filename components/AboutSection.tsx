import Experience from "@/components/Experience";

const AboutSection = ({
  headingLevel = "h1",
}: {
  headingLevel?: "h1" | "h2";
}) => {
  const Heading = headingLevel;

  return (
    <section className="scrollbar-none pb-10 md:px-10 px-4 lg:w-[80vw] w-full mx-auto">
      <Heading className="text-4xl text-center dark:text-[#FFF15C] font-bold">
        About
      </Heading>
      <Experience />
      <section className="edu my-10 wrap-break-word whitespace-pre-line">
        <h2 className="title text-2xl dark:text-[#FFF15C] text-blue-800">
          Educational Journey:
        </h2>
        <p className="body">
          {`I hold a Bachelor's degree in Computer Applications (BCA) from HR Institute of Science and Technology and am currently pursuing my Master's in Computer Applications (MCA) from Shoolini University. My academic journey has helped me build a strong foundation in computer science, software development, and problem-solving.

          I am passionate about technology and continuously explore new tools, frameworks, and programming concepts to expand my skill set. I enjoy turning ideas into practical solutions, learning through hands-on projects, and keeping up with the evolving tech landscape. I believe in continuous learning, writing better code, and growing as a developer with every challenge I take on.`}
        </p>
      </section>
      <section className="edu my-10">
        <h2 className="title text-2xl dark:text-[#FFF15C] text-blue-800">
          Interests and Hobbies:
        </h2>
        <p className="body">
          Beyond my professional pursuits, I&apos;m an avid anime otaku, travel
          enthusiast, and explorer of new topics. Whether I&apos;m coding,
          watching anime, or simply enjoying the scenery, you&apos;ll often
          find me discovering something new to experience.
        </p>
      </section>
    </section>
  );
};

export default AboutSection;
