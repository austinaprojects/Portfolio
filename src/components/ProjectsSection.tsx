import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Anime Website",
    description: "A comprehensive platform to discover, track, and stream anime. Built with a sleek user interface and smooth animations for a premium viewing experience.",
    tags: ["React", "API Integration", "Tailwind CSS"],
    link: "#",
    github: "#",
    accent: "from-blue-600 to-indigo-600",
  },
  {
    title: "AI Chatbot",
    description: "An intelligent conversational agent capable of contextual understanding and real-time responses. Features a modern chat UI and robust backend processing.",
    tags: ["Python", "Machine Learning", "WebSocket"],
    link: "#",
    github: "#",
    accent: "from-slate-500 to-blue-600",
  },
  {
    title: "DJ Mix Soundboard",
    description: "An interactive web-based DJ mixing tool. Allows users to layer tracks, apply effects, and create dynamic beat mixes in real time.",
    tags: ["JavaScript", "Web Audio API", "HTML5"],
    link: "#",
    github: "#",
    accent: "from-indigo-600 to-slate-600",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden border-t border-slate-800">
      <div className="relative z-10 container mx-auto px-6 lg:px-16">

        <div className="space-y-3 mb-16">
          <p className="text-blue-400 font-body text-sm tracking-[0.35em] uppercase font-semibold">
            My Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-blue-800/60 hover:bg-blue-950/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Card colored top bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`} />

              {/* Thumbnail placeholder */}
              <div className="w-full h-44 bg-slate-900 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.accent} opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500`} />
                </div>
              </div>

              <div className="flex-1 flex flex-col p-7">
                <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
                  {project.title}
                </h3>
                <p className="text-slate-400 font-body text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs font-body tracking-wider text-blue-300/70 bg-blue-950/30 rounded-full border border-blue-900/50">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <a href={project.github} className="text-slate-500 hover:text-slate-200 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.link} className="text-slate-500 hover:text-blue-400 transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
