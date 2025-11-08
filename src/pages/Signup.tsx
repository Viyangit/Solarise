import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);
    toast({
      title: "Account created!",
      description: "Taking you to your personalized dashboard...",
    });

    window.setTimeout(() => {
      navigate("/dashboard", { replace: true });
      setIsSubmitting(false);
    }, 900);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary/10 via-background to-primary/10 px-4 py-16">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_bottom,rgba(47,133,90,0.18)_0%,rgba(47,133,90,0)_55%)]" />

      <Card className="relative w-full max-w-md border-2 shadow-elevation transition-smooth hover:shadow-glow">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold text-forest">Create your account</CardTitle>
          <CardDescription className="text-base">
            Get started with personalized solar insights tailored to your rooftop.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" type="text" placeholder="Alex Solar" required className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" required className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" required className="h-12" />
            </div>
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full hover:-translate-y-0.5">
              {isSubmitting ? "Setting things up..." : "Create Account"}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-secondary hover:text-forest transition-smooth">
              Log in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;

