export type SkillCategory = "language" | "frontend" | "tools" | "team";

export type SortOrder = "asc" | "desc";

export type SkillFilter = "all" | SkillCategory;

export type Skill = {
  id: number;
  name: string;
  category: SkillCategory;
};
