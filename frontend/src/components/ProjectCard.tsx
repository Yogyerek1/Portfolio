type ProjectCardProps = {
  title: string;
  description: string;
  image?: string;
  siteUrl?: string;
  githubUrl?: string;
  technologies?: string[];
};

export default function ProjectCard({
  title,
  description,
  image,
  siteUrl,
  githubUrl,
  technologies,
}: ProjectCardProps) {
  return (
    <div className="flex flex-col h-full bg-[#081630]/56 backdrop-blur-md rounded-lg border border-[#7da9ff]/15 shadow-[inset_0_1px_0_rgba(191,219,254,0.09)] hover:border-[#60a5fa]/42 hover:shadow-[0_16px_40px_-12px_rgba(2,6,23,0.9),0_0_0_1px_rgba(96,165,250,0.34)] transition-all duration-300 overflow-hidden">
      {/* Project Image */}
      {image && (
        <div className="w-full h-48 overflow-hidden bg-[#030917]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-grow p-6">
        {/* Title */}
        <h3 className="text-2xl font-bold text-blue-50 mb-3">
          {title}
        </h3>

        <div className="flex flex-col justify-center flex-grow">
          {/* Description */}
          <p className="text-[#9db0cc] mb-4 text-sm leading-relaxed">
            {description}
          </p>

          {/* Technologies */}
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs font-semibold text-[#93c5fd] bg-[#3b82f6]/10 rounded-full border border-[#60a5fa]/25"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-auto pt-4">
          {siteUrl && (
            <a
              href={siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#2563eb] text-white font-semibold rounded-lg hover:bg-[#1d4ed8] hover:shadow-[0_0_26px_rgba(59,130,246,0.4)] transition-all duration-300"
            >
              <svg
                className="w-5 md:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
              Visit
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#081630]/70 text-blue-100 font-semibold rounded-lg border border-[#93c5fd]/22 hover:border-[#60a5fa]/45 hover:bg-[#081630] hover:shadow-[0_12px_28px_-10px_rgba(2,6,23,0.8)] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
