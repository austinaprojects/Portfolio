import { Mail, Phone, Github } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "austina@example.com",
    href: "mailto:austina@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/austina",
    href: "https://github.com/austina",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden border-t border-slate-800">
      <div className="relative z-10 container mx-auto px-6 lg:px-16 max-w-4xl">

        <div className="text-center space-y-3 mb-16">
          <p className="text-blue-400 font-body text-sm tracking-[0.35em] uppercase font-semibold">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400 bg-clip-text text-transparent">
              Let's connect
            </span>
          </h2>
          <p className="text-slate-400 font-body text-lg max-w-xl mx-auto pt-2">
            I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.label === "GitHub" ? "_blank" : undefined}
              rel={item.label === "GitHub" ? "noopener noreferrer" : undefined}
              className="group flex flex-col items-center text-center gap-5 p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-700/60 hover:bg-blue-950/10 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-blue-900/40 group-hover:border-blue-700/50 transition-all duration-300">
                <item.icon className="w-6 h-6 text-slate-400 group-hover:text-blue-300 transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-body uppercase tracking-widest mb-2">{item.label}</p>
                <p className="text-slate-200 font-body font-semibold group-hover:text-blue-200 transition-colors duration-300">{item.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
