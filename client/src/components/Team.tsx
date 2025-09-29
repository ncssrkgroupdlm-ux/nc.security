import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Medal, Users, Phone } from "lucide-react";
import ceoImage from "@assets/generated_images/CEO_professional_headshot_63fb3af8.png";

export default function Team() {
  const leadership = [
    {
      name: "Mr. R.K. Singh",
      position: "Chairman & Managing Director (CMD)",
      image: ceoImage,
      description: "20+ years Indian Army experience with intelligence wing and fire safety training. Founder of NCSS with extensive security and intelligence expertise.",
      experience: "20+ Years",
      specialty: "Security & Intelligence"
    },
    {
      name: "Mr. Santosh Pandey",
      position: "Chief of Client Coordination",
      image: null,
      description: "Always eager to add new feathers to the organization with great experience of more than 10 years in client relations.",
      experience: "10+ Years",
      specialty: "Client Relations"
    },
    {
      name: "Jay Prakash Singh",
      position: "Chief of HR Solution & Admin",
      image: null,
      description: "Great and successful experience in HR since past 10 years with additional expertise in skill development.",
      experience: "10+ Years",
      specialty: "HR & Administration"
    },
    {
      name: "Dep. Cmdt. Yamuna Singh",
      position: "Chief Trainer",
      image: null,
      description: "Expert chief trainer as per client requirements with support from experienced warrant officers and captains.",
      experience: "Military Background",
      specialty: "Training & Development"
    }
  ];

  const operationalTeam = [
    {
      name: "Mr. Bachcha Mishra",
      position: "Ex-Sub Inspector Bihar Police",
      description: "Leading the company successfully after a well-organized career in Bihar Police",
      icon: Medal
    },
    {
      name: "Ord/Cap D.P. Yadav",
      position: "Public Relationship Department",
      description: "Leading the public relationship department with excellent talent",
      icon: Users,
      phone: "9162376522"
    },
    {
      name: "Sub.Maj. R.S. Singh",
      position: "Ex-Indian Army",
      description: "Supporting public relationship operations with military expertise",
      icon: Medal
    },
    {
      name: "Ex Hav. Nanhaku Singh",
      position: "Indian Army Veteran",
      description: "Contributing operational excellence with army background",
      icon: Medal,
      phone: "9097806695"
    }
  ];

  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="team-badge">
            Our Team
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Leadership & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our experienced leadership team combines military expertise, industry knowledge, 
            and professional excellence to deliver superior security solutions.
          </p>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-center mb-8">Leadership Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, index) => (
              <Card key={index} className="hover-elevate h-full">
                <CardContent className="p-6 text-center">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarImage src={leader.image || ""} alt={leader.name} />
                    <AvatarFallback className="text-lg">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h4 className="font-semibold text-lg mb-1" data-testid={`leader-${leader.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {leader.name}
                  </h4>
                  <p className="text-sm text-primary font-medium mb-3">
                    {leader.position}
                  </p>
                  
                  <div className="flex justify-center gap-2 mb-3">
                    <Badge variant="outline" className="text-xs">
                      {leader.experience}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {leader.specialty}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">
                    {leader.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Operational Team */}
        <div>
          <h3 className="text-2xl font-semibold text-center mb-8">Operational Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalTeam.map((member, index) => (
              <Card key={index} className="hover-elevate h-full">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <member.icon className="h-8 w-8 text-primary" />
                  </div>
                  
                  <h4 className="font-semibold text-lg mb-1" data-testid={`member-${member.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {member.name}
                  </h4>
                  <p className="text-sm text-primary font-medium mb-3">
                    {member.position}
                  </p>
                  
                  {member.phone && (
                    <div className="flex items-center justify-center gap-1 mb-3">
                      <Phone className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {member.phone}
                      </span>
                    </div>
                  )}
                  
                  <p className="text-xs text-muted-foreground">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Training Centers */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4">Training Centers</h3>
              <p className="text-muted-foreground mb-4">
                Our training centers are managed by experienced personnel to ensure 
                the highest standards of security training and skill development.
              </p>
              <div className="text-sm text-muted-foreground">
                <p><strong>Address:</strong> Plot No. 83/991 Katar, Dalmiyanagar, Dehri, Rohtas, Bihar</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}