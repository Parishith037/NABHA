import CourseCard from "./CourseCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import mathImage from "@/assets/math-course.jpg";
import scienceImage from "@/assets/science-course.jpg";
import englishImage from "@/assets/english-course.jpg";

const CoursesSection = () => {
  const featuredCourses = [
    {
      title: "गणित की बुनियादी बातें",
      description: "Basic mathematics concepts explained in Hindi and Punjabi for better understanding",
      image: mathImage,
      duration: "4 weeks",
      students: 1234,
      rating: 4.8,
      progress: 65,
      level: "Beginner" as const,
      language: "Hindi" as const,
      isOfflineReady: true
    },
    {
      title: "Science Experiments",
      description: "Interactive science experiments that can be performed with basic materials",
      image: scienceImage,
      duration: "6 weeks",
      students: 892,
      rating: 4.9,
      progress: 30,
      level: "Intermediate" as const,
      language: "English" as const,
      isOfflineReady: true
    },
    {
      title: "English Communication",
      description: "Improve your English speaking and writing skills with practical exercises",
      image: englishImage,
      duration: "8 weeks",
      students: 2156,
      rating: 4.7,
      level: "Beginner" as const,
      language: "English" as const,
      isOfflineReady: false
    }
  ];

  const allCourses = [
    ...featuredCourses,
    {
      title: "ਪੰਜਾਬੀ ਸਾਹਿਤ",
      description: "Explore Punjabi literature and improve your reading comprehension",
      image: englishImage,
      duration: "5 weeks",
      students: 456,
      rating: 4.6,
      level: "Intermediate" as const,
      language: "Punjabi" as const,
      isOfflineReady: true
    }
  ];

  return (
    <section id="courses" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-learning-primary/10 text-learning-primary border-learning-primary/20">
            📚 Smart Courses
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Learn in Your
            <span className="text-learning-primary"> Language</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Courses designed specifically for rural students with offline capability and multi-language support
          </p>
        </div>

        <Tabs defaultValue="featured" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
            <TabsTrigger value="featured" className="data-[state=active]:bg-learning-primary data-[state=active]:text-white">
              Featured
            </TabsTrigger>
            <TabsTrigger value="all" className="data-[state=active]:bg-learning-primary data-[state=active]:text-white">
              All Courses
            </TabsTrigger>
            <TabsTrigger value="offline" className="data-[state=active]:bg-learning-primary data-[state=active]:text-white">
              Offline Ready
            </TabsTrigger>
          </TabsList>

          <TabsContent value="featured" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allCourses.map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="offline" className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allCourses.filter(course => course.isOfflineReady).map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="border-learning-primary text-learning-primary hover:bg-learning-primary hover:text-white">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;