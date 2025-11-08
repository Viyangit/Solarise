import { Sparkles, MapPin, BrainCircuit, FileText, Rocket } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Enter Your Location",
    description:
      "Simply input your address or select your rooftop on our interactive map powered by Google Maps API.",
    Icon: MapPin,
  },
  {
    id: "02",
    title: "AI Analysis",
    description:
      "Our Vertex AI models analyze satellite imagery, roof materials, shading patterns, and sun path to calculate solar potential.",
    Icon: BrainCircuit,
  },
  {
    id: "03",
    title: "Get Your Report",
    description:
      "Receive a comprehensive analysis with energy yield predictions, ROI calculations, and personalized panel recommendations.",
    Icon: FileText,
  },
  {
    id: "04",
    title: "Take Action",
    description:
      "Download your report, consult with our AI assistant, or connect with solar installers in your area to get started.",
    Icon: Rocket,
  },
];

export const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden rounded-2xl bg-card/70 backdrop-blur-sm border-2 shadow-elevation transition-smooth hover:shadow-glow"
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />

      <div className="relative container mx-auto px-6 py-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-forest transition-smooth hover:-translate-y-1">
            <Sparkles className="h-4 w-4 text-primary" />
            How SolARise Works
          </div>
          <h2 className="text-forest text-3xl md:text-4xl font-bold">
            Four simple steps to unlock your rooftop&apos;s solar potential
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            From entering your address to taking action with installers, SolARise guides you every step of the way with smart insights.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {steps.map(({ id, title, description, Icon }, index) => (
            <article
              key={id}
              className="group relative overflow-hidden rounded-xl border-2 border-border bg-white/80 p-6 shadow-soft transition-smooth hover:-translate-y-2 hover:border-secondary/60 hover:shadow-elevation"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/10 opacity-0 transition-smooth group-hover:opacity-100" />
              <div className="relative flex items-start gap-4">
                <div className="flex flex-col items-center gap-3">
                  <span className="text-2xl font-bold text-secondary tracking-[0.3em]">{id}</span>
                  <div className="h-12 w-px bg-gradient-to-b from-secondary/40 via-secondary/20 to-transparent group-hover:from-secondary/60 group-hover:via-secondary/40" />
                </div>
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary transition-smooth group-hover:bg-secondary/20">
                    <Icon className="h-4 w-4" />
                    {title}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

