import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Award, MapPin } from "lucide-react";

export default function Hero() {
  const handleContactClick = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleServicesClick = () => {
    const element = document.querySelector("#services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      {/* Floating 3D Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 animate-float">
          <Shield className="h-16 w-16 text-primary/20" />
        </div>
        <div className="absolute top-40 right-16 animate-float-delayed">
          <Users className="h-12 w-12 text-chart-2/20" />
        </div>
        <div className="absolute bottom-32 left-20 animate-float-slow">
          <Award className="h-14 w-14 text-chart-3/20" />
        </div>
        <div className="absolute bottom-20 right-24 animate-float">
          <MapPin className="h-10 w-10 text-primary/20" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <Badge 
            variant="secondary" 
            className="mb-6 px-4 py-2 text-sm font-medium"
            data-testid="hero-badge"
          >
            Established 2014 • ISO 45001:2018 Certified
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-foreground">The</span>
            <span className="block text-primary">Total Protection</span>
            <span className="block text-foreground">Solution</span>
          </h1>

          {/* Company Name */}
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-2">
              Navjawan Commando Security Services
            </h2>
            <p className="text-lg text-muted-foreground">
              A Complete Security Network & Man Power Solution
            </p>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Professional security services with ex-army trained personnel. 
            Serving government, private, and semi-government sectors across Bihar and beyond.
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-2xl mx-auto">
            <div className="text-center" data-testid="stat-experience">
              <div className="text-2xl font-bold text-primary">20+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center" data-testid="stat-growth">
              <div className="text-2xl font-bold text-chart-2">30%</div>
              <div className="text-sm text-muted-foreground">Annual Growth</div>
            </div>
            <div className="text-center" data-testid="stat-locations">
              <div className="text-2xl font-bold text-chart-3">10+</div>
              <div className="text-sm text-muted-foreground">Locations</div>
            </div>
            <div className="text-center" data-testid="stat-sectors">
              <div className="text-2xl font-bold text-primary">3</div>
              <div className="text-sm text-muted-foreground">Sectors Served</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="px-8 py-3 text-lg"
              onClick={handleContactClick}
              data-testid="button-contact-us"
            >
              Contact Us
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-3 text-lg"
              onClick={handleServicesClick}
              data-testid="button-our-services"
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        .bg-grid-pattern {
          background-image: radial-gradient(circle, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
          background-size: 30px 30px;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: -2s;
        }
        
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
          animation-delay: -4s;
        }
      `}</style>
    </section>
  );
}