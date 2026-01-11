import { Reveal } from "../components/ui/Reveal";

const experience = [
  {
    id: 1,
    role: "Senior Software Engineer",
    company: "Zolnoi Innovations",
    period: "Jun 2024 - Present",
    description: [
      "Contributed to an Industrial IoT analytics platform supporting multiple manufacturing units.",
      "Built real-time machine monitoring features processing thousands of energy data points per day.",
      "Developed dashboards, alerting systems, and reporting modules used by operations."
    ],
    tech: ["React", "IoT", "Analytics"]
  },
  {
    id: 2,
    role: "Software Engineer",
    company: "Vizzhy Inc.",
    period: "Oct 2023 - May 2024",
    description: [
      "Worked on 4+ production applications across healthcare, AI, and web platforms.",
      "Built and shipped mobile applications integrating smartwatch and CGM data via SDKs and Bluetooth.",
      "Led Android development and Play Store deployment for an AI chatbot platform."
    ],
    tech: ["Android", "Bluetooth", "AI"]
  },
  {
    id: 3,
    role: "Software Engineer",
    company: "Novac Technology Solutions",
    period: "Apr 2023 - Sep 2023",
    description: [
      "Developed and maintained 3+ Flutter-based applications including e-commerce and internal enterprise platforms.",
      "Integrated payment gateways and role-based workflows supporting hundreds of active users."
    ],
    tech: ["Flutter", "Payment Gateways"]
  },
  {
    id: 4,
    role: "Mobile Application Developer",
    company: "Scode Software Solutions",
    period: "Mar 2022 - Mar 2023",
    description: [
      "Built 5+ Flutter applications from scratch to production across e-commerce, HRMS, and vendor-focused platforms.",
      "Implemented core features including authentication, payments, push notifications, and in-app messaging."
    ],
    tech: ["Flutter", "Firebase", "Google Maps"]
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-20">
            <div className="h-px w-20 bg-white/20"></div>
            <span className="text-white/40 font-mono tracking-widest uppercase text-sm">
              Career Timeline
            </span>
          </div>
        </Reveal>

        <div className="relative border-l-2 border-white/5 ml-4 md:ml-20 space-y-20">
          {experience.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-20">
              {/* Commits Node Marker */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-black border-4 border-white/10 group-hover:border-primary transition-colors z-10" />

              <Reveal delay={index * 0.1}>
                <div className="grid md:grid-cols-[1fr_3fr] gap-4 md:gap-10">

                  {/* Metadata Column */}
                  <div className="text-white/30 font-mono text-sm pt-1">
                    <div>{exp.period}</div>
                    <div className="mt-1 text-primary/80">Bengaluru</div>
                  </div>

                  {/* Content Column */}
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {exp.company}
                    </h3>
                    <div className="text-lg text-white/50 mb-6 font-medium tracking-wide">
                      {exp.role}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {exp.description.map((point, i) => (
                        <li key={i} className="text-gray-400 text-lg leading-relaxed pl-4 border-l border-white/10">
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t, i) => (
                        <span key={i} className="text-xs font-mono text-white/30 border border-white/5 px-2 py-1 rounded hover:text-primary hover:border-primary/20 transition-colors cursor-default">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
