import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, User, Globe, Volume2 } from "lucide-react";
import { useState } from "react";
import LoginModal from "./LoginModal";

const Header = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center animate-pulse-glow">
                <span className="text-white font-bold text-sm">EL</span>
              </div>
              <span className="font-bold text-xl bg-gradient-primary bg-clip-text text-transparent">
                EduLearn
              </span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#courses" className="text-sm font-medium hover:text-learning-primary transition-colors">
                Courses
              </a>
              <a href="#features" className="text-sm font-medium hover:text-learning-primary transition-colors">
                Features
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:text-learning-primary transition-colors">
                Reviews
              </a>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <Globe className="h-4 w-4 mr-2" />
              English
            </Button>
            
            <Button variant="ghost" size="sm">
              <Volume2 className="h-4 w-4" />
            </Button>
            
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-learning-accent animate-bounce-gentle">
                3
              </Badge>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsLoginModalOpen(true)}
              className="hover:bg-learning-primary hover:text-white transition-colors"
            >
              <User className="h-4 w-4 mr-2" />
              Login
            </Button>
          </div>
        </div>
      </header>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </>
  );
};

export default Header;