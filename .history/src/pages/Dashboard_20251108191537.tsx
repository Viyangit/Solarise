import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ApiKeyForm } from "@/components/ApiKeyForm";
import { MapViewer } from "@/components/MapViewer";
import { MetricsPanel } from "@/components/MetricsPanel";
import cornerFlourish from "@/assets/corner-flourish.png";

const Dashboard = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAddress, setCurrentAddress] = useState("");

  const handleAnalyze = (apiKey: string, address: string) => {
    setAnalyzing(true);
    setCurrentAddress(address);
    // Placeholder for future integration with Google Maps Solar API
    console.log("Dashboard analyzing:", { apiKey: apiKey.slice(0, 10) + "...", address });
  };

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed top-0 right-0 w-32 h-32 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: `url(${cornerFlourish})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />

      <Navigation />

      <main className="container mx-auto px-4 py-10 relative z-10 space-y-10">
        <header className="bg-card/70 backdrop-blur-sm border-2 rounded-2xl shadow-soft p-8 transition-smooth hover:-translate-y-1 hover:shadow-elevation">
          <h2 className="text-3xl font-bold text-forest mb-3">Solar Analysis Dashboard</h2>
          <p className="text-muted-foreground max-w-2xl">
            Enter your Google Maps API key and property details to launch a detailed rooftop analysis.
            Once complete, explore personalized metrics tailored to your home.
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ApiKeyForm onAnalyze={handleAnalyze} />
            <MapViewer address={currentAddress} />
          </div>

          <aside className="space-y-6">
            {analyzing ? (
              <MetricsPanel />
            ) : (
              <div className="bg-card/60 backdrop-blur-sm rounded-xl p-6 border-2 shadow-soft text-center transition-smooth hover:-translate-y-1 hover:shadow-elevation">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">☀️</span>
                </div>
                <h3 className="text-lg font-bold text-forest mb-2">Your solar insights await</h3>
                <p className="text-sm text-muted-foreground">
                  Submit your address to unlock personalized solar metrics, savings estimates, and panel recommendations.
                </p>
              </div>
            )}
          </aside>
        </div>
      </main>

      <div
        className="fixed bottom-0 left-0 w-32 h-32 opacity-20 pointer-events-none z-0 transform rotate-180"
        style={{
          backgroundImage: `url(${cornerFlourish})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
};

export default Dashboard;

