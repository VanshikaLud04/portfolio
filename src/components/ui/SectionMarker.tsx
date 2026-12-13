import React from "react";

type SectionMarkerProps = {
  index: string;
  label: string;
  tone?: "dark" | "light";
};

const SectionMarker: React.FC<SectionMarkerProps> = ({ index, label, tone = "light" }) => {
  const line = tone === "dark" ? "bg-crema/25" : "bg-espresso/20";
  const text = tone === "dark" ? "text-crema/70" : "text-coffee";

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <span className={`eyebrow ${text} shrink-0`}>
        {index} <span className="px-1.5 opacity-50">/</span> {label}
      </span>
      <span className={`h-px flex-1 ${line}`} aria-hidden="true" />
    </div>
  );
};

export default SectionMarker;
