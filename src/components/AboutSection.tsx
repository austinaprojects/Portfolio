import React from "react";

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden border-t border-slate-800">
      <div className="relative z-10 container mx-auto px-6 lg:px-16 max-w-5xl">
        <div className="space-y-14">

          {/* Header */}
          <div className="space-y-3">
            <p className="text-blue-400 font-body text-sm tracking-[0.35em] uppercase font-semibold">
              Who I Am
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400 bg-clip-text text-transparent">
                Passionate about
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-slate-300 to-slate-400 bg-clip-text text-transparent">
                crafting ideas
              </span>
            </h2>
          </div>

          <p className="text-slate-400 font-body text-lg leading-relaxed max-w-2xl">
            I'm a creative developer who loves turning concepts into polished digital experiences.
            My core focus lies in logic, precision, and building meaningful solutions.
          </p>

          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent tracking-wide">
              Education
            </h3>
            <div className="space-y-5">
              {[
                {
                  degree: "B.E. in Computer Science and Engineering",
                  institution: "Guru Nanak Dev Engineering College, Bidar",
                  status: "Currently Pursuing",
                  current: true,
                },
                {
                  degree: "PUC",
                  institution: "Shaheen Group of Institutions",
                  status: "Completed",
                  current: false,
                },
                {
                  degree: "High School",
                  institution: "Gurunanak Public School",
                  status: "Completed",
                  current: false,
                },
              ].map((edu, i) => (
                <div key={i} className="flex gap-5 items-start p-5 rounded-xl border border-slate-800 hover:border-blue-800/60 hover:bg-blue-950/10 transition-all duration-300">
                  <div className={`mt-1.5 w-3 h-3 rounded-full flex-shrink-0 ${edu.current ? "bg-blue-500 shadow-lg shadow-blue-500/50" : "bg-slate-600"}`} />
                  <div>
                    <h4 className="text-slate-200 font-semibold text-lg">{edu.degree}</h4>
                    <p className="text-slate-400 font-body mt-0.5">{edu.institution}</p>
                    <span className={`inline-block mt-2 text-xs uppercase tracking-widest font-semibold ${edu.current ? "text-blue-400" : "text-slate-500"}`}>
                      {edu.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-5 pt-2 border-t border-slate-800">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent tracking-wide pt-8">
              Technical Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {["Python", "OOPs with Java", "C Language", "DSA (Data Structures & Algorithms)"].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-2.5 rounded-full border border-slate-700 bg-slate-800/50 text-slate-300 font-body text-sm hover:border-blue-600 hover:bg-blue-950/30 hover:text-blue-200 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
