type SkillCardProps = {
  title: string;
  items: string[];
};

export default function SkillCard({ title, items }: SkillCardProps) {
  return (
    <div className="bg-[#081630]/56 backdrop-blur-md p-6 rounded-lg border border-[#7da9ff]/15 shadow-[inset_0_1px_0_rgba(191,219,254,0.09)] hover:border-[#60a5fa]/42 hover:shadow-[0_16px_40px_-12px_rgba(2,6,23,0.9),0_0_0_1px_rgba(96,165,250,0.34)] transition-all duration-300">
      <h3 className="text-2xl font-bold text-blue-50 mb-4">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span
            key={index}
            className="px-3 py-1 text-xs font-semibold text-[#93c5fd] bg-[#3b82f6]/10 rounded-full border border-[#60a5fa]/25"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
