import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Award, Building, TrendingUp, MapPin } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Shield,
      title: "Ex-Army Personnel",
      description: "Professional security staff with military background and intelligence training"
    },
    {
      icon: Award,
      title: "Certified & Licensed",
      description: "Registered under PSARA 2005 with all mandatory statutory compliance"
    },
    {
      icon: Users,
      title: "Quality Assurance",
      description: "Regular quality checks by senior staff at client premises"
    },
    {
      icon: Building,
      title: "Multi-Sector Service",
      description: "Serving government (30%), private (47%), and semi-government (23%) sectors"
    }
  ];

  const stats = [
    { label: "Years in Business", value: "10+", color: "text-primary" },
    { label: "Annual Growth", value: "30%", color: "text-chart-2" },
    { label: "Service Locations", value: "10+", color: "text-chart-3" },
    { label: "Client Satisfaction", value: "100%", color: "text-primary" }
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="about-badge">
            About NCSS
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Who We Are</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Navjawan Commando Security Services Pvt. Ltd. (OPC) was incorporated in 2014. 
            We are one of the fast-growing organizations providing complete security solutions 
            with both male and female security personnel.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Story */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">Our Story</h3>
            <p className="text-muted-foreground leading-relaxed">
              After 20 years of distinguished service in the Indian Army with intelligence wing 
              and fire safety training, Mr. R.K. Singh founded NCSS in 2013. With extensive 
              experience in security and intelligence services, he established the company to 
              provide the highest standard of security solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Mr. Singh is a well-recognized member of reputed international Security Associations 
              and serves on the governing body of "Central Association Private Security Industry" 
              (CAPSI), which is recognized by the Ministry of Home Affairs, Government of India.
            </p>
            
            {/* Vision & Mission */}
            <div className="bg-card rounded-lg p-6 border">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Our Vision & Mission
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Our mission is to provide complete security services with talented security 
                professionals so that clients can enjoy a secure and holistic experience.
              </p>
              <p className="text-sm text-muted-foreground">
                We envision expanding our operations to meet client specifications with core 
                competencies in Security, Market Development, Business Continuity and Emergency Response.
              </p>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">Our Impact</h3>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-4">
                  <CardContent className="p-0">
                    <div className={`text-3xl font-bold ${stat.color} mb-1`} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Certifications & Licenses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">PASARA 2005</Badge>
                  <Badge variant="outline">ISO 45001:2018</Badge>
                  <Badge variant="outline">GST Registered</Badge>
                  <Badge variant="outline">EPF & ESIC</Badge>
                  <Badge variant="outline">CAPSI Member</Badge>
                  <Badge variant="outline">MSME Certified</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate">
              <CardContent className="p-6 text-center">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2" data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}