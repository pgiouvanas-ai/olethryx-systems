"use client";

import { useState } from "react";
import ContactModal from "@/components/ContactModal";

// About section and contact form.
export default function About() {
  // Tracking if the contact form is open.
  const [showContact, setShowContact] = useState(false);
    return (
        <section id="about" className="bg-ink px-6 py-20 ">
          <div>
            <h2 className="font-display text-2xl text-bone mb-6">What we are</h2>
            <p className="font-body text-base text-bone leading-relaxed max-w-2xl">
              Hi, I'm Panagiotis Giouvanas (Panos), a Software & AI Engineer and Full-Stack Developer based in Dublin, Ireland. This is my portfolio, where I showcase my work in software engineering, full-stack development and artificial intelligence, along with the projects I'm building and the technologies I'm exploring.
              <br />
              <br />
              I design, build and deploy full-stack applications, combining modern software engineering, artificial intelligence and product thinking to solve real-world problems. My work covers frontend and backend development, API design, database architecture, AI integration and application deployment, with an emphasis on well-structured, maintainable software.
              <br />
              <br />
              I'm currently developing Gaia AI Systems, an AI-powered Agritech SaaS platform exploring how agricultural data, computational algorithms and intelligent decision support can contribute to more sustainable farming practices. I've also designed, developed and deployed Retro Routes Dublin, a full-stack tourism web application featuring AI-powered customer support and interactive functionality. Olethryx itself is an ongoing development project, featuring an integrated AI assistant alongside my portfolio and engineering work.
              <br />
              <br />
              My interests extend beyond implementation. I enjoy working through the entire process of building a product, from understanding a problem and defining requirements to making technical decisions, designing systems, developing features and deploying applications. I'm particularly interested in AI engineering, intelligent applications, data-driven systems and the practices that make software reliable and effective.
              <br />
              <br />
              I'm also interested in the wider impact of technology: how we approach innovation, the decisions behind the systems we build and their consequences for people and the environment. Sustainability, ethical development and the responsible use of AI are important considerations in how I think about technology and its future.
              <br />
              <br />
              Whether it's developing a new product, improving an existing application or exploring an idea involving AI and software, I'm open to meaningful collaborations. I'd be glad to connect with individuals and businesses with projects in mind, as well as developers, designers and other professionals interested in building and exploring what's next.
            </p>
            <button 
            onClick={() => setShowContact(true)}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 border border-blue text-blue font-mono text-xs tracking-widest hover:bg-blue hover:text-ink transition-colors duration-200">
              REQUEST A MEETING →
            </button>
          </div>
          {showContact && <ContactModal onClose={() => setShowContact(false) } />}
        </section>
    )
}