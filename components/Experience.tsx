const experiences = [
  {
    role: "Freelance Full Stack Developer",
    company: "Self-employed · Remote",
    period: "Jan 2024 – Present",
    highlights: [
      "Delivered 4+ production-ready web applications for small businesses using Next.js, Node.js, and PostgreSQL, all publicly deployed with active users.",
      "Reduced API response times by ~30% through Redis caching and PostgreSQL query optimization while implementing JWT authentication and deployment pipelines.",
      "Integrated Google Gemini APIs for AI-powered document intelligence features using embeddings-based retrieval and contextual response pipelines.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Softpro India Pvt. Ltd. · On-site",
    period: "Jun 2024 – Aug 2024",
    highlights: [
      "Built an internal analytics dashboard using React, Express.js, and PostgreSQL with secure JWT authentication.",
      "Collaborated within a 6-member development team using GitHub workflows and Agile sprint planning to deliver analytics modules on schedule.",
    ],
  },
  {
    role: "Open Source Contributor – Level 4",
    company: "Hacktoberfest 2025",
    period: "Oct 2025",
    highlights: [
      "Contributed 10+ merged pull requests across open source repositories focused on REST API improvements, authentication systems, and technical documentation.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="my-10">
      <h2 className="title text-2xl dark:text-[#FFF15C] text-blue-800 mb-6">
        Experience:
      </h2>
      <div className="flex flex-col gap-6">
        {experiences.map((exp) => (
          <div
            key={`${exp.role}-${exp.period}`}
            className="border-2 dark:border-dark-1 border-dark-2 rounded-2xl p-5 dark:bg-dark-0"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-3">
              <div>
                <h3 className="text-xl font-bold dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-sm text-muted-foreground">{exp.company}</p>
              </div>
              <span className="text-sm font-semibold dark:text-[#FFF15C] text-dark-2">
                {exp.period}
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base">
              {exp.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
