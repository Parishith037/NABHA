import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Bell, Gift, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Successfully subscribed! 🎉",
        description: "You'll receive updates about new courses and features.",
      });
      setEmail("");
    }
  };

  const benefits = [
    {
      icon: <Bell className="h-5 w-5" />,
      title: "New Course Alerts",
      description: "Be first to know about new subjects"
    },
    {
      icon: <Gift className="h-5 w-5" />,
      title: "Free Resources",
      description: "Monthly worksheets and study materials"
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: "Learning Tips",
      description: "Expert advice for better studying"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-primary relative overflow-hidden">
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
            📚 Stay Updated
          </Badge>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Never Miss a 
            <span className="text-learning-accent"> Learning Update</span>
          </h2>
          
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Join 1000+ students and teachers receiving weekly updates on new courses, 
            study tips, and educational resources for rural students.
          </p>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm mb-12">
            <CardContent className="p-8">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60" />
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  className="bg-learning-accent hover:bg-learning-accent/90 text-white font-medium px-8 animate-pulse-glow"
                >
                  Subscribe Free
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {benefit.icon}
                </div>
                <h3 className="font-semibold text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-white/70 text-sm">
              Free forever • Unsubscribe anytime • Privacy protected
            </p>
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-learning-accent/20 rounded-full translate-x-32 -translate-y-32 animate-bounce-gentle"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-learning-secondary/20 rounded-full -translate-x-48 translate-y-48 animate-bounce-gentle" style={{ animationDelay: "1s" }}></div>
    </section>
  );
};

export default NewsletterSection;