import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);
    toast({
      title: "Welcome back!",
      description: "Redirecting you to your dashboard...",
    });

    const timeout = setTimeout(() => {
      navigate("/", { replace: true });
      setIsSubmitting(false);
    }, 800);

    return () => clearTimeout(timeout);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/10 px-4 py-16">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(255,179,0,0.25)_0%,rgba(255,179,0,0)_55%)]" />

      <Card className="relative w-full max-w-md border-2 shadow-elevation transition-smooth hover:shadow-glow">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold text-forest">Welcome back</CardTitle>
          <CardDescription className="text-base">
            Log in to continue exploring your rooftop&apos;s solar potential.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" required className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" required className="h-12" />
            </div>
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full hover:-translate-y-0.5">
              {isSubmitting ? "Signing you in..." : "Sign In"}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold text-secondary hover:text-forest transition-smooth">
              Get Started
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

