import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Wifi, 
  Languages, 
  Trophy, 
  Users, 
  Volume2, 
  Smartphone,
  BookOpen,
  Award,
  Heart
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Wifi className="h-6 w-6" />,
      title: "Offline Learning",
      description: "Download courses and learn without internet connectivity",
      color: "text-learning-primary"
    },
    {
      icon: <Languages className="h-6 w-6" />,
      title: "Multi-Language",
      description: "Available in English, Hindi, and Punjabi",
      color: "text-learning-secondary"
    },
    {
      icon: <Volume2 className="h-6 w-6" />,
      title: "Voice Learning",
      description: "Audio lessons for different learning styles",
      color: "text-learning-accent"
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Gamification",
      description: "Earn badges, points, and track your progress",
      color: "text-learning-warning"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Teacher Dashboard",
      description: "Educators can monitor student progress",
      color: "text-learning-success"
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile First",
      description: "Optimized for smartphones and tablets",
      color: "text-learning-primary"
    }
  ];

  const stats = [
    {
      icon: <BookOpen className="h-8 w-8 text-learning-primary" />,
      value: "50+",
      label: "Interactive Courses",
      description: "Covering all major subjects"
    },
    {
      icon: <Users className="h-8 w-8 text-learning-secondary" />,
      value: "500+",
      label: "Active Students",
      description: "Learning every day"
    },
    {
      icon: <Award className="h-8 w-8 text-learning-accent" />,
      value: "95%",
      label: "Success Rate",
      description: "Students improving grades"
    },
    {
      icon: <Heart className="h-8 w-8 text-learning-warning" />,
      value: "4.9",
      label: "Satisfaction Rating",
      description: "From students and teachers"
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        {/* Features */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-learning-secondary/10 text-learning-secondary border-learning-secondary/20">
            ✨ Key Features
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Built for
            <span className="text-learning-secondary"> Rural Students</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every feature is designed keeping rural connectivity and accessibility challenges in mind
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-card-learning transition-all duration-300 hover:-translate-y-1 border-0 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl group-hover:text-learning-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-learning-accent/10 text-learning-accent border-learning-accent/20">
            📊 Impact
          </Badge>
          <h3 className="text-2xl md:text-4xl font-bold mb-4">
            Making a
            <span className="text-learning-accent"> Real Difference</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 border-0 bg-card/80 backdrop-blur-sm hover:shadow-card-learning transition-all duration-300 hover:-translate-y-1">
              <CardContent className="space-y-4 p-0">
                <div className="flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold">
                  {stat.value}
                </div>
                <div className="text-lg font-medium">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;