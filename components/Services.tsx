"use client";
import { useState } from "react";
import ServiceCard from "@/components/ServiceCard";
import type { Service } from "@/components/ServiceCard";
import ServiceModal from "@/components/ServiceModal";

// Services content
const services: Service[] = [
  {
    name: "Software engineering & development",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "Supabase", "CI/CD"],
    description: "I build websites, applications and software systems tailored to the needs of each business. My work spans the full development process, from understanding requirements and planning functionality to designing interfaces, developing frontend and backend applications, building database architectures and integrating external services. I focus on writing clean, maintainable code and developing reliable software that solves practical problems, delivers a good user experience and provides a solid foundation for future growth.",
  },
  {
    name: "AI engineering & development",
    stack: ["Python", "FastAPI", "LLMs", "RAG", "AI Agents"],
    description: "Developing software that uses artificial intelligence to solve practical problems, simplify everyday tasks and improve how applications work. This includes integrating large language models into applications, connecting AI to business data, building intelligent assistants and automating workflows. The goal is to make AI genuinely useful by integrating it into complete software products that are practical, reliable and easy to use.",
  },
  
  {
    name: "Product development",
    stack: ["UI/UX", "Agile/Scrum", "Prototyping", "Product Strategy", "Product Roadmaping"],
    description: "Helping turn an idea into something that can actually be built. This starts with understanding the problem, the people who will use the product and what they need. From there, I help define the features, work out priorities and plan how the product should take shape, keeping business goals and technical possibilities in mind.",
  },
  
  
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleExploreService = (service: Service) => {
  setSelectedService(service);
};
  return (
    <section id="services" className="bg-ink px-6 py-24">
      <h2 className="font-display text-2xl text-bone mb-12">Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} onExploreService={() => handleExploreService(service)}/>
        ))}
      </div>
      {selectedService && (
  <ServiceModal
    service={selectedService}
    onClose={() => setSelectedService(null)}
  />
)}
    </section>
  );
}