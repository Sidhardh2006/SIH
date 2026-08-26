import type { OutputFormat } from "./generation";

export type UserRole =
  | "content_creator"
  | "marketer"
  | "student"
  | "business_agency"
  | "other";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type UserProfile = {
  name: string;
  email: string;
  role: UserRole;
  primaryUsage: OutputFormat[];
  experienceLevel: ExperienceLevel;
};

export const ROLE_LABELS: Record<UserRole, string> = {
  content_creator: "Content Creator",
  marketer: "Marketer",
  student: "Student",
  business_agency: "Business / Agency",
  other: "Other",
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  content_creator: "You create videos, posts, and campaigns for audiences.",
  marketer: "You build brand narratives and drive growth.",
  student: "You're researching, learning, and building projects.",
  business_agency: "You serve clients or run an organisation.",
  other: "Something else — you'll tell us more later.",
};
