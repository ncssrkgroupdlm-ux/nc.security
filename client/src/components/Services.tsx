import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Eye, 
  Users, 
  Building, 
  AlertTriangle, 
  Search,
  UserCheck,
  ClipboardCheck,
  Award
} from "lucide-react";

export default function Services() {
  const mainServices = [
    {
      icon: Shield,
      title: "Armed/Unarmed Security",
      description: "Professional security personnel for comprehensive protection of premises and assets",
      features: ["Male & Female Personnel", "Ex-Army Staff", "24/7 Coverage"]
    },
    {
      icon: Eye,
      title: "Surveillance & Monitoring", 
      description: "Advanced surveillance systems and monitoring services for enhanced security",
      features: ["CCTV Monitoring", "Access Control", "Real-time Alerts"]
    },
    {
      icon: Building,
      title: "Facility Management",
      description: "Complete facility management including housekeeping and maintenance services",
      features: ["Housekeeping", "Maintenance", "Property Care"]
    },
    {
      icon: Users,
      title: "VIP Protection",
      description: "Specialized protection services for high-profile individuals and executives",
      features: ["Personal Security", "Event Security", "Executive Protection"]
    }
  ];

  const responsibilities = [
    {
      icon: UserCheck,
      title: "Visitor Management",
      description: "Screening and recording details of every visitor"
    },
    {
      icon: Search,
      title: "Security Checks",
      description: "Physical search and inspection of workers, vehicles, and materials"
    },
    {
      icon: Shield,
      title: "Property Protection",
      description: "Keep safety of movable and immovable property"
    },
    {
      icon: Eye,
      title: "Surveillance",
      description: "Proper surveillance and monitoring of public areas"
    },
    {
      icon: AlertTriangle,
      title: "Fire Safety",
      description: "Maintain serviceability of fire fighting & safety equipment"
    },
    {
      icon: ClipboardCheck,
      title: "Security Audits",
      description: "Regular security audits and quality assurance checks"
    }
  ];

  const sectors = [
    { name: "Government", percentage: 30, color: "bg-primary" },
    { name: "Private", percentage: 47, color: "bg-chart-2" },
    { name: "Semi Government", percentage: 23, color: "bg-chart-3" }
  ];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="services-badge">
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Complete Security Solutions</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We provide comprehensive security services across multiple sectors with trained 
            professionals and state-of-the-art equipment to ensure total protection.
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mainServices.map((service, index) => (
            <Card key={index} className="hover-elevate h-full">
              <CardHeader className="text-center pb-4">
                <service.icon className="h-12 w-12 text-primary mx-auto mb-3" />
                <CardTitle className="text-lg" data-testid={`service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>
                <ul className="space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-center gap-1">
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security Management Responsibilities */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">Security Management Responsibilities</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {responsibilities.map((responsibility, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <responsibility.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-2" data-testid={`responsibility-${responsibility.title.toLowerCase().replace(/\s+/g, '-')}`}>
                        {responsibility.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {responsibility.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sector Distribution */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-center mb-8">Sectors We Serve</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {sectors.map((sector, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className={`w-20 h-20 ${sector.color} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                    <span className="text-2xl font-bold text-white">{sector.percentage}%</span>
                  </div>
                  <h4 className="font-semibold text-lg" data-testid={`sector-${sector.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {sector.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">Sector Coverage</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Additional Service Areas */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Industry Presence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Power</span>
                    <Badge variant="outline">40%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Banking</span>
                    <Badge variant="outline">20%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Infrastructure</span>
                    <Badge variant="outline">20%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Other</span>
                    <Badge variant="outline">20%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Service Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span className="text-sm">Trained Professionals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-chart-2" />
                    <span className="text-sm">Quality Assurance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-chart-3" />
                    <span className="text-sm">Multi-Location Coverage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm">24/7 Support</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}