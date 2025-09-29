import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { X, ExternalLink } from "lucide-react";

// Import generated images
import operationsCenter from "@assets/generated_images/Security_operations_center_facility_0f734bab.png";
import securityTeam from "@assets/generated_images/Professional_security_team_photo_cad7be63.png";
import headquarters from "@assets/generated_images/Corporate_headquarters_building_8b49d563.png";
import trainingFacility from "@assets/generated_images/Security_training_facility_5b56334c.png";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<any>(null);

  // todo: remove mock functionality
  const images = [
    {
      id: 1,
      src: operationsCenter,
      title: "Security Operations Center",
      category: "Facilities",
      description: "Modern security operations center with advanced monitoring systems"
    },
    {
      id: 2,
      src: securityTeam,
      title: "Professional Security Team",
      category: "Team",
      description: "Our trained security personnel ready for deployment"
    },
    {
      id: 3,
      src: headquarters,
      title: "Corporate Headquarters",
      category: "Facilities",
      description: "NCSS corporate headquarters in Dehri, Rohtas, Bihar"
    },
    {
      id: 4,
      src: trainingFacility,
      title: "Training Facility",
      category: "Training",
      description: "State-of-the-art training facility for security personnel"
    },
    // Additional mock images for demonstration
    {
      id: 5,
      src: operationsCenter,
      title: "Surveillance Control Room",
      category: "Facilities",
      description: "24/7 surveillance monitoring and control systems"
    },
    {
      id: 6,
      src: securityTeam,
      title: "VIP Protection Team",
      category: "Team",
      description: "Specialized VIP protection and executive security team"
    },
    {
      id: 7,
      src: trainingFacility,
      title: "Fire Safety Training",
      category: "Training",
      description: "Comprehensive fire safety and emergency response training"
    },
    {
      id: 8,
      src: headquarters,
      title: "Regional Office",
      category: "Facilities",
      description: "One of our regional offices serving multiple locations"
    }
  ];

  const categories = ["All", "Facilities", "Team", "Training"];

  const filteredImages = selectedCategory === "All" 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="gallery-badge">
            Gallery
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Facilities & Team</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our state-of-the-art facilities, professional team, and training centers 
            that enable us to deliver exceptional security services.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              data-testid={`category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <div>
                  <Card className="group overflow-hidden hover-elevate cursor-pointer">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={image.src}
                        alt={image.title}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                        data-testid={`image-${image.title.toLowerCase().replace(/\s+/g, '-')}`}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <ExternalLink className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-1">{image.title}</h3>
                      <Badge variant="outline" className="mb-2 text-xs">
                        {image.category}
                      </Badge>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {image.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
                </div>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl p-0">
                <div className="relative">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold">{image.title}</h3>
                      <Badge variant="outline">{image.category}</Badge>
                    </div>
                    <p className="text-muted-foreground">{image.description}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Gallery Stats */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-primary mb-1" data-testid="stat-facilities">
                10+
              </div>
              <div className="text-sm text-muted-foreground">Facilities</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-chart-2 mb-1" data-testid="stat-training-centers">
                5+
              </div>
              <div className="text-sm text-muted-foreground">Training Centers</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-chart-3 mb-1" data-testid="stat-team-members">
                100+
              </div>
              <div className="text-sm text-muted-foreground">Team Members</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}