import ProjectCard from "./ProjectCard.tsx";
import { projects } from "../config";
import type { ProjectType } from "./types";

export default function ProjectList() {
  return (
    <div>
      <h1 className="text-3xl text-center md:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight">
        Projects
      </h1>
      <div className="flex justify-center my-6">
        <hr className="w-3/12 h-[1px] border-0 bg-gradient-to-r from-transparent via-[#60a5fa]/55 to-transparent" />
      </div>
      <br />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {projects.map((project: ProjectType) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            siteUrl={project.siteUrl}
            githubUrl={project.githubUrl}
            technologies={project.technologies}
          />
        ))}
      </div>
    </div>
  );
}
