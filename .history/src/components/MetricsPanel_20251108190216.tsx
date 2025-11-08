import { Zap, DollarSign, PanelTop, Leaf, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  unit: string;
  gradient: string;
}

const MetricCard = ({ icon, title, value, unit, gradient }: MetricCardProps) => {
  return (
    <Card className={`group shadow-soft border-2 overflow-hidden transition-smooth hover:-translate-y-1 hover:shadow-elevation ${gradient}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2 text-forest">
          <div className="bg-card/80 p-2 rounded-lg backdrop-blur-sm transition-smooth group-hover:scale-110">
            {icon}
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-forest">{value}</span>
          <span className="text-sm text-muted-foreground font-medium">{unit}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export const MetricsPanel = () => {
  const metrics = [
    {
      icon: <Zap className="h-4 w-4 text-primary" />,
      title: "Est. Annual Output",
      value: "8,450",
      unit: "kWh/year",
      gradient: "gradient-card",
    },
    {
      icon: <DollarSign className="h-4 w-4 text-secondary" />,
      title: "Annual Savings",
      value: "$1,268",
      unit: "per year",
      gradient: "bg-gradient-to-br from-secondary/5 to-secondary/10",
    },
    {
      icon: <PanelTop className="h-4 w-4 text-accent" />,
      title: "Recommended Panels",
      value: "18",
      unit: "panels",
      gradient: "bg-gradient-to-br from-accent/5 to-accent/10",
    },
    {
      icon: <Leaf className="h-4 w-4 text-forest" />,
      title: "CO₂ Offset",
      value: "4.2",
      unit: "tons/year",
      gradient: "bg-gradient-to-br from-emerald-50 to-green-50",
    },
    {
      icon: <Clock className="h-4 w-4 text-accent-yellow" />,
      title: "Payback Period",
      value: "6.8",
      unit: "years",
      gradient: "bg-gradient-to-br from-yellow-50 to-amber-50",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border-2 shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-elevation">
        <h3 className="text-xl font-bold text-forest mb-1">Analysis Results</h3>
        <p className="text-sm text-muted-foreground">
          Based on rooftop area, orientation, and local solar irradiance
        </p>
      </div>
      
      <div className="grid gap-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>
    </div>
  );
};
