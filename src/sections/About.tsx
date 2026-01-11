import { SpotlightCard } from "../components/ui/SpotlightCard";
import { GraduationCap } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";

const education = [
    {
        school: "Don Bosco College, Tamil Nadu",
        degree: "Bachelor of Computer Science",
        year: "2016 – 2019",
        grade: "CGPA: 6.2/10.0"
    }
];

const highlights = [
    { value: "4+", label: "Years Experience" },
    { value: "16+", label: "Apps Delivered" },
    { value: "5+", label: "Industries Served" },
    { value: "24/7", label: "Commitment" }
];

const languages = [
    { name: "English", level: "Professional" },
    { name: "Tamil", level: "Native" },
    { name: "Kannada", level: "Working" }
];

export const About = () => {
    return (
        <section id="about" className="py-32 px-4 sm:px-10">
            <div className="max-w-7xl mx-auto">

                {/* Intro */}
                <Reveal>
                    <div className="grid md:grid-cols-2 gap-16 mb-24">
                        <div>
                            <h2 className="text-6xl font-bold mb-8 leading-tight">
                                Engineered for <br />
                                <span className="text-primary">Scale.</span>
                            </h2>
                        </div>
                        <div className="prose prose-invert prose-lg text-gray-300">
                            <p>
                                Senior Software Engineer with 4+ years of experience building production-grade mobile and web applications using Flutter, SwiftUI, and Jetpack Compose.
                            </p>
                            <p>
                                Strong expertise in end-to-end app delivery, device integrations, performance optimization, and store deployments across Android and iOS. Proven ability to independently own complex applications and collaborate across cross-functional teams.
                            </p>
                        </div>
                    </div>
                </Reveal>

                {/* Education Grid */}
                <Reveal delay={0.2}>
                    <div className="text-2xl font-bold mb-8 flex items-center gap-3">
                        <GraduationCap className="text-primary" />
                        Academic Timeline
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 mb-24">
                        {education.map((edu, idx) => (
                            <SpotlightCard key={idx} className="p-8 bg-white/5 border-white/10">
                                <div className="text-sm font-mono text-primary mb-2">{edu.year}</div>
                                <h3 className="text-xl font-bold mb-1">{edu.school}</h3>
                                <div className="text-gray-400 mb-4">{edu.degree}</div>
                                <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-bold">
                                    {edu.grade}
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>
                </Reveal>

                <div className="grid md:grid-cols-2 gap-12 border-t border-white/10 pt-12">

                    {/* Honors & Awards - Minimal List */}
                    <Reveal delay={0.3}>
                        <h3 className="text-xl font-bold mb-6 text-white uppercase tracking-widest">
                            Impact
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            {highlights.map((item, idx) => (
                                <div key={idx} className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="text-3xl font-bold text-primary mb-1">{item.value}</div>
                                    <div className="text-sm text-gray-400 font-medium">{item.label}</div>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    {/* Languages - Minimal Badges */}
                    <Reveal delay={0.4}>
                        <h3 className="text-xl font-bold mb-6 text-white uppercase tracking-widest">
                            Languages
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {languages.map((lang, idx) => (
                                <div key={idx} className="px-4 py-2 border border-white/10 rounded-full text-sm hover:bg-white/5 transition-colors cursor-default">
                                    <span className="text-white font-medium">{lang.name}</span>
                                    <span className="text-white/40 ml-2">/ {lang.level}</span>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                </div>

            </div>
        </section>
    );
};
