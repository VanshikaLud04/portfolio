export type SectionLink = {
  id: string;
  label: string;
  short: string;
  index: string;
};

export const sections: SectionLink[] = [
  { id: "hero", label: "Cover", short: "Cover", index: "00" },
  { id: "about", label: "Profile", short: "Profile", index: "01" },
  { id: "projects", label: "Selected Work", short: "Work", index: "02" },
  { id: "experience", label: "Experience", short: "Log", index: "03" },
  { id: "record", label: "Education & Recognition", short: "Record", index: "04" },
  { id: "skills", label: "Technical Toolkit", short: "Toolkit", index: "05" },
  { id: "contact", label: "Contact", short: "Contact", index: "06" },
];
