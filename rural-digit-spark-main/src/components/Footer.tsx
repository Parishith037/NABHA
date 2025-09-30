import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  BookOpen, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart,
  ExternalLink
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "All Courses", href: "#courses" },
    { name: "For Teachers", href: "#teachers" },
    { name: "Progress Tracking", href: "#progress" },
    { name: "Offline Learning", href: "#offline" },
    { name: "Mobile App", href: "#app" }
  ];

  const subjects = [
    { name: "गणित (Mathematics)", href: "#math" },
    { name: "विज्ञान (Science)", href: "#science" },
    { name: "English Language", href: "#english" },
    { name: "ਪੰਜਾਬੀ ਭਾਸ਼ਾ", href: "#punjabi" },
    { name: "Social Studies", href: "#social" }
  ];

  const support = [
    { name: "Help Center", href: "#help" },
    { name: "Contact Support", href: "#contact" },
    { name: "System Requirements", href: "#requirements" },
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Terms of Service", href: "#terms" }
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl">EduLearn</span>
            </div>
            
            <p className="text-background/80">
              Empowering rural students in Nabha with smart, offline-first digital education. 
              Learn anytime, anywhere, in your own language.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-learning-primary" />
                <span>Nabha, Punjab, India</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-learning-primary" />
                <span>hello@edulearn.nabha</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-learning-primary" />
                <span>+91 98765 43210</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" variant="ghost" className="h-9 w-9 p-0 hover:bg-learning-primary hover:text-white">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-9 w-9 p-0 hover:bg-learning-primary hover:text-white">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-9 w-9 p-0 hover:bg-learning-primary hover:text-white">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-9 w-9 p-0 hover:bg-learning-primary hover:text-white">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-background/80 hover:text-learning-primary transition-colors flex items-center group"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subjects */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Subjects</h3>
            <ul className="space-y-3">
              {subjects.map((subject, index) => (
                <li key={index}>
                  <a 
                    href={subject.href}
                    className="text-background/80 hover:text-learning-secondary transition-colors flex items-center group"
                  >
                    {subject.name}
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Support</h3>
            <ul className="space-y-3">
              {support.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href}
                    className="text-background/80 hover:text-learning-accent transition-colors flex items-center group"
                  >
                    {item.name}
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-background/20" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4 text-sm text-background/80">
            <span>© {currentYear} EduLearn. All rights reserved.</span>
            <span>•</span>
            <span>Smart Education Initiative</span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <span className="text-background/80">Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current animate-pulse" />
            <span className="text-background/80">for rural students in Nabha</span>
          </div>
        </div>

        {/* Language Notice */}
        <div className="mt-8 text-center">
          <p className="text-background/60 text-sm">
            Available in English • हिंदी में उपलब्ध • ਪੰਜਾਬੀ ਵਿੱਚ ਉਪਲਬਧ
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;