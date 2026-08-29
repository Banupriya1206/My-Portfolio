

export const CapabilityStrip = () => {
  const capabilities = [
    "WEB",
    "DESIGN",
    "PROJECTS",
    "RESUMES",
    "PRESENTATIONS",
    "CREATIVE"
  ];

  return (
    <div className="w-full border-y border-white/5 py-8 bg-surface/30 backdrop-blur-sm overflow-hidden flex flex-nowrap">
      <div className="flex gap-16 md:gap-32 items-center justify-around w-full px-6 min-w-max animate-[marquee_20s_linear_infinite]">
        {capabilities.map((item, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-sm md:text-base font-display font-medium tracking-widest text-muted uppercase">
              {item}
            </span>
            {i !== capabilities.length - 1 && (
              <span className="w-1.5 h-1.5 rounded-full bg-accent-purple/50 hidden md:block"></span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
