import { SpotlightCard } from "../components/ui/SpotlightCard";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import { TiltCard } from "../components/ui/TiltCard";
import { useState } from "react";
import { ProjectModal } from "../components/ui/ProjectModal";

const projects = [
    {
        title: "Integrate - Industrial IoT",
        category: "IOT // ANALYTICS",
        desc: "Industrial IoT Analytics Platform for monitoring machine energy and operational efficiency.",
        tech: ["PWA", "Android", "iOS", "IoT"],
        link: null,
        github: null,
        details: {
            problem: "Monitoring machine efficiency and energy usage manually is inefficient.",
            solution: "A real-time analytics dashboard receiving data from IoT sensors.",
            impact: "Improved operational efficiency in manufacturing units."
        }
    },
    {
        title: "Vizzhy - AI Health Platform",
        category: "HEALTH // AI",
        desc: "AI-powered health multi-omics platform integrating smartwatch and CGM data.",
        tech: ["Android", "iOS", "Bluetooth", "Health"],
        link: null,
        github: null,
        details: {
            problem: "Disparate health data from various devices.",
            solution: "Unified platform integrating data from smartwatches and CGMs via Bluetooth.",
            impact: "Enabled continuous health tracking and AI-driven insights."
        }
    },
    {
        title: "Hanooman.AI",
        category: "AI // CHATBOT",
        desc: "AI chatbot application similar to ChatGPT for Android with Flutter-based web interface.",
        tech: ["Android", "Flutter", "AI"],
        link: null,
        github: null,
        details: {
            problem: "Need for accessible AI assistance on mobile.",
            solution: "Native Android and Flutter web interfaces for an AI chatbot.",
            impact: "Expanded access to AI tools for mobile users."
        }
    },
    {
        title: "HRMS Applications",
        category: "ENTERPRISE",
        desc: "Android app connecting farmers to distributors with real-time price tracking.",
        tech: ["Android", "Google Maps", "Supply Chain"],
        link: null,
        github: null,
        details: {
            problem: "Inefficient supply chain visibility.",
            solution: "Location-based tracking and price monitoring app.",
            impact: "Better connections between farmers and distributors."
        }
    },
    {
        title: "Kazito & Q2 Smart",
        category: "E-COMMERCE",
        desc: "E-commerce applications with full workflows, payment gateways, and stock tracking.",
        tech: ["Android", "iOS", "E-commerce"],
        link: null,
        github: null,
        details: {
            problem: "Need for robust mobile e-commerce solutions.",
            solution: "Full-featured apps with payment and inventory management.",
            impact: "Streamlined online sales for clients."
        }
    },
    {
        title: "Kuppai Raja",
        category: "MARKETPLACE",
        desc: "Marketplace application for recyclable materials with price negotiation.",
        tech: ["Android", "Marketplace", "Google Maps"],
        link: null,
        github: null,
        details: {
            problem: "Difficulty in finding vendors for recyclable materials.",
            solution: "Marketplace app with vendor discovery and negotiation.",
            impact: "Facilitated recycling material trade."
        }
    }
];

export const Projects = () => {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <section id="work" className="py-24 px-4 sm:px-10">
            <div className="max-w-7xl mx-auto">
                <Reveal>
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
                        Key Projects
                    </h2>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <Reveal key={index} delay={index * 0.1} className="h-full" width="100%">
                            <div onClick={() => setSelectedProject(project)} className="cursor-pointer h-full">
                                <TiltCard>
                                    <SpotlightCard className="group relative overflow-hidden flex flex-col justify-between h-full min-h-[300px] p-8 hover:border-primary/50 transition-all">

                                        <div className="relative z-10">
                                            <div className="flex justify-between items-start mb-6">
                                                <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-2 py-1 rounded">
                                                    {project.category}
                                                </span>
                                                <div className="flex gap-2">
                                                    {project.github && (
                                                        <div className="text-text-secondary hover:text-white transition-colors">
                                                            <Github size={20} />
                                                        </div>
                                                    )}
                                                    {project.link && (
                                                        <div className="text-text-secondary hover:text-white transition-colors">
                                                            <ExternalLink size={20} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                                                {project.title}
                                            </h3>

                                            <p className="text-text-secondary leading-relaxed mb-6 text-sm">
                                                {project.desc}
                                            </p>
                                        </div>

                                        <div className="relative z-10 border-t border-white/5 pt-4 mt-auto">
                                            <div className="flex flex-wrap gap-4 items-center">
                                                <Code2 size={14} className="text-primary" />
                                                {project.tech.map((t, i) => (
                                                    <span key={i} className="text-xs font-medium text-text-secondary">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </TiltCard>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <ProjectModal
                    project={selectedProject}
                    isOpen={!!selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            </div>
        </section>
    );
};
