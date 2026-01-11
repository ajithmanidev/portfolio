import { Reveal } from "../components/ui/Reveal";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

export const Contact = () => {
    return (
        <section id="contact" className="min-h-[80vh] bg-black text-white flex flex-col justify-between pt-32 pb-12 px-4 md:px-20 relative overflow-hidden">

            {/* Background Noise */}
            <div className="absolute inset-0 bg-[noise] opacity-5 pointer-events-none" />

            <Reveal width="100%">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="flex flex-col gap-6 mb-20">
                        <span className="text-primary font-mono tracking-widest uppercase text-sm">
                            Available for Opportunities
                        </span>
                        <h2 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase text-white mix-blend-exclusion">
                            GET IN<br />TOUCH
                        </h2>
                    </div>

                    <div className="group relative inline-block">
                        <a href="mailto:ajith.vnb83@gmail.com" className="relative z-10 text-2xl md:text-5xl font-bold text-white/60 group-hover:text-white transition-colors duration-300 border-b border-white/20 pb-2 group-hover:border-white">
                            ajith.vnb83@gmail.com
                        </a>
                    </div>
                </div>
            </Reveal>

            <footer className="w-full max-w-7xl mx-auto border-t border-white/10 pt-10 mt-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="flex flex-col gap-4">
                    <div className="flex gap-10 mt-0">
                        <a
                            href="https://github.com/ajithmanidev"
                            target="_blank"
                            className="text-zinc-400 hover:text-white transition-colors"
                        >
                            <Github size={30} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/ajith-mani-dev"
                            target="_blank"
                            className="text-zinc-400 hover:text-white transition-colors"
                        >
                            <Linkedin size={30} />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <span className="text-xs text-white/30 uppercase tracking-widest">Location</span>
                    <span className="text-white/60">Bengaluru, India</span>
                </div>

                <div className="flex flex-col gap-4">
                    <span className="text-xs text-white/30 uppercase tracking-widest">Time</span>
                    <span className="text-white/60">{new Date().getFullYear()} © Edition</span>
                </div>

                <div className="flex flex-col gap-4 justify-end">
                    <span className="text-[10rem] leading-none font-black text-white/5 absolute bottom-[-2rem] right-0 pointer-events-none select-none">
                        AM
                    </span>
                </div>
            </footer>

        </section >
    );
};
