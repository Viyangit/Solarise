import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface MapViewerProps {
  address: string;
}

export const MapViewer = ({ address }: MapViewerProps) => {
  return (
    <Card className="group shadow-elevation border-2 overflow-hidden transition-smooth hover:-translate-y-1 hover:shadow-glow">
      <CardHeader className="bg-gradient-to-r from-secondary/10 to-primary/10 transition-smooth">
        <CardTitle className="flex items-center gap-2">
          <div className="bg-secondary/20 p-2 rounded-lg transition-smooth group-hover:bg-secondary/30">
            <MapPin className="h-5 w-5 text-secondary" />
          </div>
          Solar Potential Map
        </CardTitle>
        <CardDescription>
          Hybrid satellite view showing solar irradiance levels
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {/* Map placeholder with legend */}
        <div className="relative">
          <div className="aspect-video bg-gradient-to-br from-muted via-card to-muted/50 flex items-center justify-center transition-smooth">
            <div className="text-center space-y-4 p-8">
              <div className="bg-card/80 backdrop-blur-sm rounded-xl p-6 shadow-soft inline-block transition-smooth hover:-translate-y-0.5 hover:shadow-elevation">
                <MapPin className="h-12 w-12 text-secondary mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">
                  {address ? `Analyzing: ${address}` : "Enter an address to view solar map"}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Map integration requires Google Maps JavaScript API
                </p>
              </div>
            </div>
          </div>
          
          {/* Solar Potential Legend */}
          <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm rounded-xl shadow-elevation p-4 border-2 transition-smooth hover:-translate-y-1 hover:shadow-glow">
            <h4 className="text-sm font-bold text-forest mb-3">Solar Potential</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-gradient-to-r from-emerald-500 to-emerald-600" />
                <span className="text-xs font-medium">High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-gradient-to-r from-amber-400 to-amber-500" />
                <span className="text-xs font-medium">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-gradient-to-r from-orange-400 to-orange-500" />
                <span className="text-xs font-medium">Low</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
