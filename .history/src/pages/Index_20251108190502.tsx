import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ApiKeyForm } from "@/components/ApiKeyForm";
import { MapViewer } from "@/components/MapViewer";
import { MetricsPanel } from "@/components/MetricsPanel";
import { HowItWorks } from "@/components/HowItWorks";
import cornerFlourish from "@/assets/corner-flourish.png";

const Index = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAddress, setCurrentAddress] = useState("");

  const handleAnalyze = (apiKey: string, address: string) => {
    setAnalyzing(true);
    setCurrentAddress(address);
    // In a real app, this would trigger the Google Maps Solar API
    console.log("Analyzing:", { apiKey: apiKey.slice(0, 10) + "...", address });
  };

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

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <ApiKeyForm onAnalyze={handleAnalyze} />
            <MapViewer address={currentAddress} />
          </div>

          <aside className="space-y-6">
            {analyzing && <MetricsPanel />}
            
            {!analyzing && (
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border-2 shadow-soft text-center transition-smooth hover:-translate-y-1 hover:shadow-elevation">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">☀️</span>
                </div>
                <h3 className="text-lg font-bold text-forest mb-2">
                  Ready to Go Solar?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Enter your address above to see personalized solar metrics for your rooftop
                </p>
              </div>
            )}
          </aside>
        </div>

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
