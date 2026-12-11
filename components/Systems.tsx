"use client";
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import type { Project } from "@/components/ProjectCard";

type ProjectDetail = Project & {
  problem: string;
  solution: string;
  build: string;
  roadmap: {
    title: string;
    status: "COMPLETE" | "IN PROGRESS" | "PLANNED";
  }[];
};

// The three real projects shown in this section
const projects: ProjectDetail[] = [
  {
    name: "Gaia AI Systems",
    logo: "/gaia-logo.png",
    status: "IN DEV",
    industry: ["Agritech", "AI", "Sustainability"],
    stack: ["Next.js", "TypeScript", "FastAPI", "Supabase"],
    description: "Helping farms produce better food while becoming more sustainable and financially viable.",
    problem: "Today, farms that want to use more sustainable and traditional farming methods often face a difficult trade off. Producing higher quality products while protecting the land and using more responsible farming practices can require more time, labour and resources, which can make the farm much more expensive to run. This puts pressure on both farmers and consumers. Farmers can struggle to make their businesses financially viable, while consumers are often left choosing between expensive products from smaller sustainable farms or cheaper products from large scale production, where quality and environmental impact can be very different.",
    solution: "Gaia was created to enhance traditional farming methods with technology, data and AI. The aim is to help farms improve the quality of what they produce while using their resources more sustainably and keeping the business financially viable. Farmers will be able to receive recommendations tailored to their own farm, helping them understand where they can use fewer resources, improve their farming practices and reduce unnecessary costs. The goal is to support the farmer rather than replace the knowledge and experience that comes from traditional farming. By making sustainable farming more practical and viable, Gaia aims to support a better quality of life for farmers in the countryside while helping consumers have access to fresher, higher quality and healthier products.",
    build: "Gaia is being developed with Next.js and TypeScript for the frontend, Python and FastAPI for the backend, and Supabase for PostgreSQL database management, authentication and row-level security. The architecture separates the application, backend services and AI capabilities, allowing each component to be developed, maintained and improved independently as the platform evolves. The system is designed around the specific needs of each farm. By analysing farm data alongside individual operating conditions and requirements, Gaia aims to provide tailored recommendations that help farmers use resources more efficiently, improve sustainability and reduce unnecessary operating costs.",
    roadmap: [
  { title: "Platform foundation", status: "IN PROGRESS" },
  { title: "Farm data integration", status: "PLANNED" },
  { title: "AI-powered recommendations", status: "PLANNED" },
],
  },
  {
    name: "Retro Routes Dublin",
    logo: "/retro_logo_new.png",
    status: "LIVE",
    industry: ["Tourism", "AI", "Culture"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    description: "An AI-powered travel platform connecting tourists with Dublin's vintage scene and culture.",
    problem: "Retro Routes Dublin needed a stronger online presence that reflected its identity and made its tours easier to discover. Potential visitors needed a clear place to explore the experiences on offer, understand what made them different and find information to help them choose the right tour. Relying on scattered information across different platforms made it harder to present the business as a distinctive experience and connect with potential customers.",
    solution: "I saw an opportunity to give this business a stronger online presence with a website built specifically around its tours, its identity and what it offers visitors in Dublin. I proposed a three stage approach for Retro Routes Dublin. The first stage was to create a customised website to present the tours and the experience in one place. The second stage will introduce an AI chat that can help visitors decide which tour is right for them, discover things they can do in Dublin and learn more about Irish language and culture. The third stage will introduce online booking connected to the AI experience once the website reaches enough traffic to support it. This will give visitors a direct way to move from discovering a tour to booking it.",
    build: "Retro Routes Dublin was built using Next.js and TypeScript, with Tailwind CSS for the frontend styling and Resend for transactional email. The website was designed around the business, its identity and its tours, with a structure that provides a foundation for future development. The initial version focuses on establishing the business's online presence and presenting its tours through a dedicated website. The architecture also allows the platform to evolve as the project develops, with plans to introduce an AI-powered chat experience and, at a later stage, online booking functionality. These additions can be integrated into the existing application without requiring the website to be rebuilt.",
    roadmap: [
  { title: "Website development", status: "COMPLETE" },
  { title: "AI tour assistant", status: "PLANNED" },
  { title: "Online booking", status: "PLANNED" },
],
  },
  {
    name: "Olethryx AI Systems",
    logo: "/logo.png",
    status: "LIVE",
    industry: ["Portfolio", "AI", "Engineering"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    description: "An AI-powered portfolio showcasing intelligent software solutions for real-world applications.",
    problem: "Olethryx began as a way to bring my software engineering work, projects and services together in one place. I wanted a portfolio that went beyond presenting finished work and could also demonstrate how I approach software development, AI integration and product engineering. It needed to provide a foundation for showcasing existing projects while leaving room to develop new ideas, explore technologies and gradually expand into an independent software studio.",
    solution: "The first stage established the website as the foundation of the studio: bringing my projects, services and software engineering work together in one place, while giving each project its own identity and story. The second stage introduced an integrated AI assistant, giving clients and collaborators a more interactive way to explore Olethryx, understand its services, learn about its projects and discover opportunities to work together. The third stage will expand Olethryx into a smart client and studio platform. Clients will have dedicated workspaces where they can follow their projects, track progress, access relevant information and interact with their work. Collaborators will be able to contribute, coordinate and work alongside the studio within the same environment. The long-term vision is to bring the entire experience together: from discovering an idea and starting a project to developing it, managing its progress and collaborating throughout its lifecycle.",
    build: "Olethryx is being built with Next.js, TypeScript and Tailwind CSS using a component based structure. The first stage is being developed from the ground up as a real software project, with reusable components and structured project data that make the platform easy to expand. The foundation is being designed with the future stages in mind, giving the AI experience and client platform a natural place to grow within the same system.",
    roadmap: [
  { title: "Portfolio website", status: "COMPLETE" },
  { title: "AI assistant", status: "COMPLETE" },
  { title: "Client and studio platform", status: "PLANNED" },
],
  },
];

export default function Systems() {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  
  return (
    <section id="systems" className="bg-ink px-6 py-24">
      <h2 className="font-display text-2xl text-bone mb-12">Systems</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard 
            key={project.name} 
            project={project}
            onViewDetails={() => {
                setSelectedProject(project);
            }}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}