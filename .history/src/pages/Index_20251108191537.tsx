import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { Button } from "@/components/ui/button";
import cornerFlourish from "@/assets/corner-flourish.png";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      {/* Decorative corner flourish */}
      <div 
        className="fixed top-0 right-0 w-32 h-32 opacity-20 pointer-events-none z-0"
        style={{ 
          backgroundImage: `url(${cornerFlourish})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      <Navigation />
      
      <main className="container mx-auto px-4 py-8 relative z-10 space-y-12">
        <HeroSection />

        <HowItWorks />

        <section className="bg-card/70 backdrop-blur-sm border-2 rounded-2xl shadow-soft p-10 text-center space-y-4 transition-smooth hover:-translate-y-1 hover:shadow-elevation">
          <h3 className="text-2xl font-bold text-forest">Ready to analyze your rooftop?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Create a free SolARise account to unlock your personal dashboard with interactive maps,
            AI-powered analysis, and tailored recommendations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="hover:-translate-y-0.5">
              <a href="/signup" aria-label="Create your SolARise account">Get Started</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="hover:-translate-y-0.5">
              <a href="/login" aria-label="Log in to your SolARise dashboard">Log in</a>
            </Button>
          </div>
        </section>

        {/* Environmental impact callout */}
        <div className="bg-gradient-to-r from-secondary/10 via-primary/10 to-accent/10 rounded-2xl p-8 shadow-soft border-2 text-center transition-smooth hover:-translate-y-1 hover:shadow-elevation">
          <h3 className="text-2xl font-bold text-forest mb-3">
            Join the Clean Energy Revolution
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every solar installation reduces carbon emissions and contributes to a sustainable future. 
            Start your journey toward energy independence today.
          </p>
        </div>
      </main>

      {/* Bottom decorative flourish */}
      <div 
        className="fixed bottom-0 left-0 w-32 h-32 opacity-20 pointer-events-none z-0 transform rotate-180"
        style={{ 
          backgroundImage: `url(${cornerFlourish})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
        }}
      />
    </div>
  );
};

export default Index;
