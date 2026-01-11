import { Reveal } from "../components/ui/Reveal";
import { SpotlightCard } from "../components/ui/SpotlightCard";
import { Code2, Database, Smartphone, Globe, Layers, Cpu } from "lucide-react";

const skillCategories = [
    {
        icon: Smartphone,
        title: "Mobile Development",
        items: [
            { name: "Flutter", level: 95 },
            { name: "React Native", level: 85 },
            { name: "Jetpack Compose", level: 85 },
            { name: "SwiftUI", level: 80 }
        ]
    },
    {
        icon: Globe,
        title: "Web Technologies",
        items: [
            { name: "React", level: 90 },
            { name: "TypeScript", level: 85 },
            { name: "Node.js", level: 80 },
            { name: "Tailwind CSS", level: 90 }
        ]
    },
    {
        icon: Code2,
        title: "Languages",
        items: [
            { name: "Dart", level: 95 },
            { name: "Kotlin", level: 85 },
            { name: "Swift", level: 80 },
            { name: "JavaScript", level: 90 }
        ]
    },
    {
        icon: Layers,
        title: "State Management",
        items: [
            { name: "Bloc", level: 95 },
            { name: "Provider", level: 90 },
            { name: "Riverpod", level: 90 },
            { name: "Redux", level: 75 }
        ]
    },
    {
        icon: Cpu,
        title: "Architecture & Design",
        items: [
            { name: "Clean Architecture", level: 90 },
            { name: "MVVM", level: 95 },
            { name: "SOLID Principles", level: 90 },
            { name: "Design Patterns", level: 85 }
        ]
    },
    {
        icon: Database,
        title: "Backend & Cloud",
        items: [
            { name: "Firebase", level: 90 },
            { name: "REST APIs", level: 90 },
            { name: "GraphQL", level: 80 },
            { name: "CI/CD", level: 85 }
        ]
    }
];

export const Skills = () => {
    return (
        <section id="skills" className="py-32 px-4 sm:px-10">
            <div className="max-w-7xl mx-auto">
                <Reveal>
                    <div className="flex items-center gap-4 mb-20">
                        <div className="h-px w-20 bg-white/20"></div>
                        <span className="text-white/40 font-mono tracking-widest uppercase text-sm">
                            Technical Stack
                        </span>
                    </div>
                </Reveal>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, idx) => (
                        <Reveal key={idx} delay={idx * 0.1} className="h-full" width="100%">
                            <SpotlightCard className="p-6 bg-white/5 border-white/10 h-full">
                                {/* Icon */}
                                <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10">
                                    <category.icon className="text-primary" size={24} />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold mb-4">
                                    {category.title}
                                </h3>

                                {/* Skills List */}
                                <div className="flex flex-wrap gap-2">
                                    {category.items.map((item, skillIdx) => (
                                        <span
                                            key={skillIdx}
                                            className="px-2.5 py-1 text-xs font-mono bg-white/5 text-gray-300 rounded border border-white/10 hover:border-primary/50 hover:text-primary transition-colors"
                                        >
                                            {item.name}
                                        </span>
                                    ))}
                                </div>
                            </SpotlightCard>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};
