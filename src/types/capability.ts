export type CapabilityCategory =
  | "Pengembangan web"
  | "Otomasi dan konten"
  | "Infrastruktur"
  | "IT Support"
  | "Aplikasi dan alat pengembang";
export type CapabilityLevel = "Pengalaman proyek" | "Pengalaman praktis";
export interface Capability {
  id: string;
  name: string;
  category: CapabilityCategory;
  level: CapabilityLevel;
  summary: string;
  evidence: string[];
  relatedExperience: string[];
  relatedProjects: string[];
  status: "verified" | "learning";
}
