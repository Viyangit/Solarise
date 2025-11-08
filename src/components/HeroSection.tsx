import { Zap, Leaf, TrendingUp } from "lucide-react";
import heroImage from "@/assets/solar-hero.jpg";

export const HeroSection = () => {
  const highlights = [
    { id: "analysis", label: "Real-time Analysis", Icon: Zap },
    { id: "eco", label: "Eco-Friendly", Icon: Leaf },
    { id: "savings", label: "Cost Savings", Icon: TrendingUp },
  ];

  return (
    <section className="relative overflow-hidden rounded-2xl shadow-elevation mb-8 transition-smooth hover:shadow-glow">
      <div
        className="relative bg-cover bg-center min-h-[300px] md:min-h-[400px] flex items-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-secondary/80 to-transparent" />

        <div className="relative container mx-auto px-6 py-12 md:py-20">
          <div className="max-w-2xl space-y-8">
            <div className="space-y-4 transition-smooth animate-in fade-in slide-in-from-left-8 duration-700">
              <h2 className="text-white mb-4 drop-shadow-lg">
              Harness the Power of the Sun
            </h2>
              <p className="text-white/95 text-lg md:text-xl mb-8 drop-shadow-md max-w-xl">
                Discover your rooftop's solar potential and calculate savings with our AI-powered analyzer. Turn sunlight into sustainable energy.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 md:gap-6 text-white/90">
              {highlights.map(({ id, label, Icon }) => (
                <div
                  key={id}
                  className="group flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 transition-smooth hover:bg-white/20 hover:-translate-y-1"
                >
                  <div className="bg-accent-yellow/30 backdrop-blur-sm rounded-full p-2 transition-smooth group-hover:scale-110 group-hover:bg-accent-yellow/40">
                    <Icon className="h-5 w-5 text-accent-yellow" />
                  </div>
                  <span className="font-medium text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
