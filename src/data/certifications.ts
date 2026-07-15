export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  link: string;
}

export const certificates: Certificate[] = [
  {
    title: "Deep Learning Specialization",
    issuer: "Coursera (DeepLearning.AI)",
    date: "2023",
    link: "https://coursera.org/verify/your-link"
  },
  {
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    date: "2023",
    link: "https://example.com/cert-link"
  }
];