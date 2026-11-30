"use client";

import { useEffect, useState } from "react";

// Modal render
type ProjectDetail = {
  name: string;
  logo: string;
  media?: {
  type: "image" | "video";
  src: string;
  caption: string;
}[];
  status: "LIVE" | "IN DEV";
  industry: string[];
  stack: string[];
  problem: string;
  solution: string;
  build: string;
  roadmap: {
    title: string;
    status: "COMPLETE" | "IN PROGRESS" | "PLANNED";
  }[];
};

type ProjectModalProps = {
  project: ProjectDetail;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeMedia, setActiveMedia] = useState(0);
  // Closes the modal with escape key and prevents page from scrolling.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="bg-panel border border-panel-line max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="text-bone hover:text-blue transition-colors duration-200 mb-6 font-mono text-sm"
        >
          × CLOSE
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-6">
          <img src={project.logo} alt={`${project.name} logo`} className="h-9 w-auto shrink-0" />
          <span className="font-display text-xl text-bone">{project.name}</span>
        </div>
        {/* Project Status */}
<div className="flex items-center justify-between border border-panel-line p-4 mb-8">
  <div>
    <p className="font-mono text-xs text-blue uppercase tracking-wider mb-1">
      Project Status
    </p>
    <p className="text-sm text-bone">
      {project.status === "LIVE" ? "Live & Operational" : "In Development"}
    </p>
  </div>

  <span
    className={`font-mono text-xs px-3 py-1 border ${
      project.status === "LIVE"
        ? "border-green-500/40 text-green-400"
        : "border-blue/40 text-blue"
    }`}
  >
    {project.status}
  </span>
</div>
        {/* Multimedia Gallery */}
{project.media && project.media.length > 0 && (
  <div className="mb-8">
    <h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-3">
      Project Showcase
    </h3>

    {/* Main media */}
    <div className="relative border border-panel-line bg-ink overflow-hidden">
      {project.media[activeMedia].type === "image" ? (
        <img
          src={project.media[activeMedia].src}
          alt={project.media[activeMedia].caption}
          className="w-full aspect-video object-cover"
        />
      ) : (
        <video
          key={project.media[activeMedia].src}
          src={project.media[activeMedia].src}
          controls
          className="w-full aspect-video"
        />
      )}
    </div>

    {/* Caption and navigation */}
    <div className="flex items-center justify-between gap-3 mt-3">
      <p className="text-sm text-bone">
        {project.media[activeMedia].caption}
      </p>

      <div className="flex gap-2 shrink-0">
        <button
          onClick={() =>
            setActiveMedia((current) =>
              (current - 1 + project.media!.length) % project.media!.length
            )
          }
          className="border border-panel-line px-3 py-2 text-bone hover:border-blue"
          aria-label="Previous media"
        >
          ←
        </button>

        <button
          onClick={() =>
            setActiveMedia((current) =>
              (current + 1) % project.media!.length
            )
          }
          className="border border-panel-line px-3 py-2 text-bone hover:border-blue"
          aria-label="Next media"
        >
          →
        </button>
      </div>
    </div>

    {/* Media thumbnails */}
    <div className="flex gap-2 mt-3 overflow-x-auto">
      {project.media.map((item, index) => (
        <button
          key={item.src}
          onClick={() => setActiveMedia(index)}
          className={`shrink-0 border p-1 text-xs font-mono ${
            activeMedia === index
              ? "border-blue text-blue"
              : "border-panel-line text-bone"
          }`}
        >
          {item.type === "image" ? "IMAGE" : "VIDEO"} {index + 1}
        </button>
      ))}
    </div>
  </div>
)}
        {/* Problem */}
        <h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-2">Problem</h3>
        <p className="text-sm text-bone mb-6">{project.problem}</p>

        {/* Solution */}
        <h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-2">Solution</h3>
        <p className="text-sm text-bone mb-6">{project.solution}</p>
        {/* Project Highlights */}
<h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-3">
  Project Highlights
</h3>

<div className="grid grid-cols-2 gap-3 mb-8">
  {project.industry.map((item) => (
    <div
      key={item}
      className="border border-panel-line p-3 text-sm text-bone hover:border-blue transition-colors"
    >
      {item}
    </div>
  ))}
</div>
        {/* Technology Stack */}
<h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-3">
  Technology Stack
</h3>

<div className="flex flex-wrap gap-2 mb-8">
  {project.stack.map((tech) => (
    <span
      key={tech}
      className="border border-panel-line px-3 py-2 text-xs font-mono text-bone hover:border-blue transition-colors"
    >
      {tech}
    </span>
  ))}
</div>
        {/* Build */}
        <h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-2">Build</h3>
        <p className="text-sm text-bone mb-6">{project.build}</p>
        
        {/* Development Roadmap */}
<h3 className="font-mono text-xs text-blue uppercase tracking-wider mb-4">
  Development Roadmap
</h3>

<div className="space-y-4 mb-6">
  {project.roadmap.map((item, index) => (
    <div key={index} className="flex items-start gap-3">
      <div className="h-2 w-2 rounded-full bg-blue mt-1.5 shrink-0" />
      <div>
        <p className="text-sm text-bone">{item.title}</p>
        <p className="font-mono text-xs text-blue mt-1">{item.status}</p>
      </div>
    </div>
  ))}
</div>
        
      </div>
    </div>
  );
}