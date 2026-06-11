// Types configuration for Tony Kiprono Langat's Portfolio Applet

export interface ProjectAnalysis {
  estimatedComplexity: string;
  estimatedHours: number;
  recommendedArchitecture: string;
  requiredIntegrations: string[];
  workflowSteps: string[];
  aiPotential: string;
  tonyNote: string;
}

export interface ClientLead {
  id: string;
  name: string;
  email: string;
  message: string;
  projectType: string;
  status: string;
  date: string;
}

export interface TechSkill {
  name: string;
  logoIcon?: string;
  description: string;
  subtools: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  skills: TechSkill[];
  simulatedOutput: string;
}
