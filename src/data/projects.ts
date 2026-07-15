export interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string; // Place images in /public/projects
  github: string;
  liveDemo: string;
}

export const projects: Project[] = [
  {
    title: "Real-Time Object Detection",
    description: "A mobile-optimized computer vision model using YOLOv8 to detect and track objects in real-time via a smartphone camera.",
    technologies: ["Python", "PyTorch", "OpenCV", "YOLO"],
    image: "/projects/project1.jpg", // Add this image to your /public/projects folder
    github: "https://github.com/yourusername/project1",
    liveDemo: "https://example.com/demo1",
  },
  {
    title: "AI-Powered Image Segmentation",
    description: "Deep learning model for background removal and semantic segmentation in mobile photography applications.",
    technologies: ["TensorFlow", "Deep Learning", "Python"],
    image: "/projects/project2.jpg",
    github: "https://github.com/yourusername/project2",
    liveDemo: "https://example.com/demo2",
  },
];