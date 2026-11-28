import type { StackIconName } from "./icons";

export interface TechItem {
  name: string;
  /**
   * tech-stack-icons name, or a key special-cased in the TechStack section
   * ("fastapi", "groq" and "ansible" render custom SVGs).
   */
  icon: StackIconName;
}

export interface TechCategory {
  category: string;
  items: TechItem[];
}

export const techStackData: TechCategory[] = [
  {
    category: "LANGUAGES",
    items: [
      { name: "Java", icon: "java" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    category: "BACKEND",
    items: [
      { name: "Spring Boot", icon: "spring" },
      { name: "Microservices", icon: "docker" },
      { name: "REST APIs", icon: "json" },
      { name: "GraphQL", icon: "graphql" },
    ],
  },
  {
    category: "DATA & MESSAGING",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "Redis", icon: "redis" },
      { name: "RabbitMQ", icon: "rabbitmq" },
    ],
  },
  {
    category: "CLOUD & DEVOPS",
    items: [
      { name: "AWS", icon: "aws" },
      { name: "Terraform", icon: "terraform" },
      { name: "Ansible", icon: "ansible" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Docker", icon: "docker" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    category: "TOOLS",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
    ],
  },
];
