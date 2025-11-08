import { useState } from "react";
import { MapPin, Key, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface ApiKeyFormProps {
  onAnalyze: (apiKey: string, address: string) => void;
}

export const ApiKeyForm = ({ onAnalyze }: ApiKeyFormProps) => {
  const [apiKey, setApiKey] = useState("");
  const [address, setAddress] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!apiKey.trim()) {
      toast({
        title: "API Key Required",
        description: "Please enter your Google Maps API key to continue.",
        variant: "destructive",
      });
      return;
    }
    
    if (!address.trim()) {
      toast({
        title: "Address Required",
        description: "Please enter a valid address to analyze.",
        variant: "destructive",
      });
      return;
    }
    
    onAnalyze(apiKey, address);
    toast({
      title: "Analysis Started",
      description: "Calculating solar potential for your location...",
    });
  };

  return (
    <Card className="group shadow-soft border-2 gradient-card transition-smooth hover:-translate-y-1 hover:shadow-elevation focus-within:-translate-y-1 focus-within:shadow-elevation">
      <CardHeader className="transition-smooth">
        <CardTitle className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg transition-smooth group-hover:bg-primary/20">
            <Search className="h-5 w-5 text-primary" />
          </div>
          Start Your Solar Analysis
        </CardTitle>
        <CardDescription className="text-base">
          Enter your Google Maps API key and address to discover your rooftop's solar potential
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="apiKey" className="flex items-center gap-2 text-sm font-semibold">
              <Key className="h-4 w-4 text-accent" />
              Google Maps API Key
            </Label>
            <Input
              id="apiKey"
              type="text"
              placeholder="AIza..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="h-12 border-2 transition-smooth focus:border-secondary focus-visible:ring-secondary hover:border-secondary/60"
            />
            <p className="text-xs text-muted-foreground">
              Need an API key? Get one from the{" "}
              <a 
                href="https://developers.google.com/maps/documentation/javascript/get-api-key" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-secondary hover:text-forest underline"
              >
                Google Cloud Console
              </a>
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="h-4 w-4 text-accent" />
              Property Address
            </Label>
            <Input
              id="address"
              type="text"
              placeholder="123 Solar Street, Green City, CA 90210"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="h-12 border-2 transition-smooth focus:border-secondary focus-visible:ring-secondary hover:border-secondary/60"
            />
            <p className="text-xs text-muted-foreground">
              Enter the complete address including street, city, and postal code
            </p>
          </div>

          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full hover:-translate-y-0.5"
          >
            <Search className="mr-2 h-5 w-5" />
            Analyze Solar Potential
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
