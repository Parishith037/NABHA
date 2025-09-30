import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Class 8 Student",
      location: "Nabha, Punjab",
      content: "EduLearn ने मेरी गणित में बहुत मदद की है। अब मैं ऑफलाइन भी पढ़ सकती हूँ!",
      rating: 5,
      avatar: "PS",
      language: "Hindi"
    },
    {
      name: "Ravi Singh",
      role: "Mathematics Teacher",
      location: "Rural School, Nabha",
      content: "This platform has transformed how my students learn. The progress tracking helps me support each student better.",
      rating: 5,
      avatar: "RS",
      language: "English"
    },
    {
      name: "ਅਮਨਪ੍ਰੀਤ ਕੌਰ",
      role: "ਕਲਾਸ 10 ਵਿਦਿਆਰਥੀ",
      location: "ਨਾਭਾ, ਪੰਜਾਬ",
      content: "ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹਨਾ ਬਹੁਤ ਆਸਾਨ ਹੈ। ਮੇਰੇ ਨੰਬਰ ਬਹੁਤ ਵਧੇ ਹਨ!",
      rating: 5,
      avatar: "AK",
      language: "Punjabi"
    },
    {
      name: "Dr. Meera Patel",
      role: "School Principal",
      location: "Government School, Nabha",
      content: "EduLearn addresses the real challenges of rural education. Our students love the interactive content.",
      rating: 5,
      avatar: "MP",
      language: "English"
    },
    {
      name: "Arjun Kumar",
      role: "Class 9 Student",
      location: "Village School, Nabha",
      content: "Science experiments को समझना अब बहुत आसान हो गया है। Great platform!",
      rating: 5,
      avatar: "AK",
      language: "Hindi"
    },
    {
      name: "Simran Kaur",
      role: "Parent",
      location: "Nabha District",
      content: "My daughter studies even when there's no internet. This app is perfect for our area.",
      rating: 5,
      avatar: "SK",
      language: "English"
    }
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-learning-warning/10 text-learning-warning border-learning-warning/20">
            💬 Student Voices
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What Students &
            <span className="text-learning-warning"> Teachers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real feedback from students, teachers, and parents in Nabha using EduLearn
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-card-learning transition-all duration-300 hover:-translate-y-1 border-0 bg-card/80 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-learning-warning text-learning-warning" />
                  ))}
                </div>

                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-6 w-6 text-learning-primary/20" />
                  <p className="text-muted-foreground italic pl-4">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`/placeholder-avatar-${index}.jpg`} />
                    <AvatarFallback className="bg-learning-primary text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.location}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {testimonial.language}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 text-muted-foreground">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-learning-warning text-learning-warning" />
              ))}
            </div>
            <span className="text-lg font-medium">
              4.9 out of 5 from 500+ reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;