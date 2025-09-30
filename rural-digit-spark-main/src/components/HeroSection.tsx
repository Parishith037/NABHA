import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Users, BookOpen, Award } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-16 md:py-24">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
              🎓 Smart Education for Rural Students
            </Badge>
            
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Learn Without
                <br />
                <span className="text-learning-accent">Limits</span>
              </h1>
              
              <p className="text-xl text-white/90 max-w-lg">
                Empowering rural students in Nabha with interactive, offline-first digital learning. 
                Available in English, Hindi, and Punjabi.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-learning-primary hover:bg-white/90 shadow-lg animate-scale-in">
                <Play className="h-5 w-5 mr-2" />
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 animate-fade-in" style={{ animationDelay: "200ms" }}>
                <BookOpen className="h-5 w-5 mr-2" />
                Browse Courses
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center animate-fade-in" style={{ animationDelay: "400ms" }}>
                <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2 mx-auto hover:scale-110 transition-transform">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-white/80">Students</div>
              </div>
              <div className="text-center animate-fade-in" style={{ animationDelay: "500ms" }}>
                <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2 mx-auto hover:scale-110 transition-transform">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-sm text-white/80">Courses</div>
              </div>
              <div className="text-center animate-fade-in" style={{ animationDelay: "600ms" }}>
                <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-2 mx-auto hover:scale-110 transition-transform">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-white">95%</div>
                <div className="text-sm text-white/80">Success Rate</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage} 
                alt="Students learning with digital devices" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-learning-accent/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
      
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-learning-accent/10 rounded-full -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-learning-secondary/10 rounded-full translate-x-48 translate-y-48"></div>
    </section>
  );
};

export default HeroSection;