import Menu from "@/components/Menu";
import TechStack from "@/components/TechStack";

interface Experience {
  title: string;
  subtitle: string;
  company: string;
  companyUrl: string;
  date: string;
  description: string;
  techstack: string[];
}

const Work = () => {
  const experiences: Experience[] = [
    {
      title: "Working Holiday - South Korea",
      subtitle: "Personal Development",
      company: "Seoul",
      companyUrl:"",
      date: "October 2026 - September 2027",
      description: "Trying to get out of my comfort zone, adapting to life in a new environment.",
      techstack: ["social skills", "human decency"]
  },
    {
      title: "Junior Backend Developer",
      subtitle: "Fulltime",
      company: "dotSource",
      companyUrl: "https://www.dotsource.de/",
      date: "April 2025 - September 2026",
      description:
        "Building scalable backend APIs in a 30+ Microservice system for a leading healthcare provider in Germany (B2B software solution)",
      techstack: [
        "Nestjs",
        "TypeScript",
        "Vitest",
        "Microservice Architecture (pain)",
        "Redis",
        "Kubernetes",
      ],
    },
    {
      title: "Software Consultant",
      subtitle: "Working Student",
      company: "araneaCONSULT",
      companyUrl: "https://araneaconsult.de",
      date: "Feb 2022 - Dec 2022",
      description:
        "I worked on IAM and SSO related projects. Learned that consulting is hard because clients don't know what they want.",
      techstack: ["IAM", "SSO", "Linux CLI"],
    },
    {
      title: "E-Commerce Solutions Architect",
      subtitle: "Working Student",
      company: "VietBeans",
      companyUrl: "https://vietbeans.de/",
      date: "Feb 2023 - Sep 2024",
      description:
        "Collaborated with a small team of coffee enthusiasts to develop a platform promoting fair trade and high-quality Vietnamese coffee in Germany ☕.",
      techstack: [
        "Wordpress",
        "Shopify",
        "E-Commerce",
        "Html",
        "CSS",
        "React.js",
        "Node.js",
        "How to make good coffee.",
      ],
    },
  ];
  return (
    <div className="w-screen min-h-svh flex flex-col font-mono pt-[18vh] pb-32">
      <div className="mx-auto w-full max-w-220 px-[clamp(1.5rem,8vw,5rem)] text-[clamp(1rem,1.4vw,1.15rem)] text-gray-500">
        <h2 className="text-[clamp(1.6rem,5vw,2.25rem)] font-bold text-black">
          work.
        </h2>
        <p className="mt-[clamp(0.5rem,1vw,0.75rem)]">
          how I spend my life...
        </p>
        <div className="mt-12 space-y-8">
          {experiences.map((experiences) => (
            <div>
              <h3 className="text-[clamp(1.15rem,2.5vw,1.35rem)] text-black">
                {experiences.title}
              </h3>
              <p>
                {experiences.subtitle} @{" "}
                <a
                  className="font-bold italic text-blue-500"
                  href={experiences.companyUrl}
                  target="_blank"
                >
                  {experiences.company}
                </a>{" "}
                | {experiences.date}
              </p>
              <p className="mt-2">{experiences.description}</p>
              <TechStack techstack={experiences.techstack} />
            </div>
          ))}
        </div>
        <Menu />
      </div>
    </div>
  );
};

export default Work;
