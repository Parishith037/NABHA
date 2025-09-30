import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, Download, Wifi, Play, ArrowRight, CheckCircle } from "lucide-react";

const CTASection = () => {
  const features = [
    "Download courses for offline learning",
    "Track progress across all subjects", 
    "Learn in your preferred language",
    "Get certificates upon completion"
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-learning-success/10 text-learning-success border-learning-success/20">
              🚀 Ready to Start?
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Join the
              <span className="text-learning-success"> Smart Education</span>
              <br />Revolution Today
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your learning journey with India's most advanced rural education platform
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-center space-x-3 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CheckCircle className="h-6 w-6 text-learning-success flex-shrink-0" />
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-white shadow-learning">
                  <Play className="h-5 w-5 mr-2" />
                  Start Learning Now
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-learning-primary text-learning-primary hover:bg-learning-primary hover:text-white">
                  <Download className="h-5 w-5 mr-2" />
                  Download App
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Smartphone className="h-4 w-4" />
                  <span>Mobile Optimized</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Wifi className="h-4 w-4" />
                  <span>Works Offline</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4" />
                  <span>Free to Start</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <Card className="bg-gradient-accent p-8 text-white border-0 shadow-2xl animate-scale-in">
                <CardContent className="text-center space-y-6 p-0">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                    <Smartphone className="h-10 w-10" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Download the App</h3>
                    <p className="text-white/90">
                      Get the full EduLearn experience on your smartphone
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white/20 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span>Android APK</span>
                        <Button size="sm" variant="secondary" className="bg-white text-learning-accent hover:bg-white/90">
                          Download
                        </Button>
                      </div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span>PWA (All Devices)</span>
                        <Button size="sm" variant="secondary" className="bg-white text-learning-accent hover:bg-white/90">
                          Install
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="text-center pt-4">
                    <p className="text-white/70 text-sm">
                      ⭐ 4.9/5 rating from 500+ users
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 animate-bounce-gentle">
                <Badge className="bg-learning-success text-white">FREE</Badge>
              </div>
              <div className="absolute -bottom-4 -right-4 animate-bounce-gentle" style={{ animationDelay: "0.5s" }}>
                <Badge className="bg-learning-warning text-white">NEW</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;