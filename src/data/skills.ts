export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "C++", "Kotlin", "SQL"],
  },
  {
    title: "AI/ML",
    skills: ["Machine Learning", "Deep Learning", "Neural Networks", "Computer Vision"],
  },
  {
    title: "Libraries",
    skills: ["PyTorch", "TensorFlow", "OpenCV", "NumPy", "Pandas"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
];