import SkillCard from "./SkillCard";
import { skills } from "../config";

export default function Skills() {
  return (
    <div className="pt-5">
      <h1 className="text-3xl text-center md:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight">
        Skills
      </h1>
      <div className="flex justify-center my-6">
        <hr className="w-3/12 h-[1px] border-0 bg-gradient-to-r from-transparent via-[#60a5fa]/55 to-transparent" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {skills.map((skill, index) => (
          <SkillCard key={index} title={skill.title} items={skill.items} />
        ))}
      </div>
    </div>
  );
}
