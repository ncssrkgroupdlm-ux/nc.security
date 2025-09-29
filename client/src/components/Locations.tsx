import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building, Phone, Users } from "lucide-react";

export default function Locations() {
  const locations = [
    {
      city: "Dehri on Sone",
      state: "Bihar",
      type: "Head Office",
      address: "Plot No. 83/991 Katar, Dalmiyanagar, Dehri, Rohtas, Bihar - 821305",
      isHeadquarters: true
    },
    {
      city: "Patna",
      state: "Bihar",
      type: "Regional Office",
      address: "Patna, Bihar"
    },
    {
      city: "Chapra",
      state: "Bihar", 
      type: "Branch Office",
      address: "Chapra, Bihar"
    },
    {
      city: "Aurangabad",
      state: "Bihar",
      type: "Branch Office", 
      address: "Aurangabad, Bihar"
    },
    {
      city: "Sasaram",
      state: "Bihar",
      type: "Branch Office",
      address: "Sasaram, Bihar"
    },
    {
      city: "Gaya",
      state: "Bihar",
      type: "Branch Office",
      address: "Gaya, Bihar"
    },
    {
      city: "Allahabad",
      state: "Uttar Pradesh",
      type: "Regional Office",
      address: "Allahabad, Uttar Pradesh"
    },
    {
      city: "Ranchi",
      state: "Jharkhand",
      type: "Regional Office",
      address: "Ranchi, Jharkhand"
    },
    {
      city: "Kolkata",
      state: "West Bengal",
      type: "Regional Office",
      address: "Kolkata, West Bengal"
    }
  ];

  const stats = [
    { label: "States Covered", value: "4", icon: MapPin },
    { label: "Office Locations", value: "10+", icon: Building },
    { label: "Service Areas", value: "50+", icon: Users },
    { label: "Help Desk", value: "24/7", icon: Phone }
  ];

  const getLocationIcon = (type: string) => {
    if (type === "Head Office") return "🏢";
    if (type === "Regional Office") return "🏛️";
    return "🏪";
  };

  return (
    <section id="locations" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="locations-badge">
            Our Locations
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Strategic Coverage Across Regions</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            With offices strategically located across Bihar, Jharkhand, Uttar Pradesh, and West Bengal, 
            we provide comprehensive security coverage throughout Eastern India.
          </p>
        </div>

        {/* Coverage Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold text-primary mb-1" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {locations.map((location, index) => (
            <Card key={index} className={`hover-elevate ${location.isHeadquarters ? 'ring-2 ring-primary/20' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="text-xl">{getLocationIcon(location.type)}</span>
                    {location.city}
                  </CardTitle>
                  {location.isHeadquarters && (
                    <Badge variant="default" className="text-xs">
                      HQ
                    </Badge>
                  )}
                </div>
                <Badge variant="outline" className="text-xs w-fit">
                  {location.type}
                </Badge>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {location.state}
                  </p>
                  <p className="text-xs text-muted-foreground" data-testid={`location-${location.city.toLowerCase().replace(/\s+/g, '-')}`}>
                    {location.address}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Information */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Head Office Details */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-primary" />
                  Head Office
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-semibold text-sm">Address</h4>
                  <p className="text-sm text-muted-foreground">
                    Navjawan Commando Security Services Pvt. Ltd.<br />
                    Near Petrol Pump, AT-Rattubigha<br />
                    Dalmiyanagar, Rohtas (Bihar) 821305
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Contact</h4>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Phone className="h-3 w-3" />
                      9097806695, 9162376522
                    </p>
                    <p className="text-sm text-muted-foreground">
                      ncss.rkgroupdlm@gmail.com
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Desk */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Help Desk
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-semibold text-sm">24/7 Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Our help desk is available round the clock to assist with 
                    all your security needs and emergency situations.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Emergency Response</h4>
                  <p className="text-sm text-muted-foreground">
                    Immediate response team deployment for urgent security requirements 
                    across all our service locations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Service Coverage Map */}
        <div className="mt-16 text-center">
          <Card className="max-w-3xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-4">Service Coverage</h3>
              <p className="text-muted-foreground mb-6">
                Our comprehensive network ensures reliable security services across multiple states 
                with local expertise and regional coordination.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="space-y-1">
                  <h4 className="font-semibold">Bihar</h4>
                  <p className="text-muted-foreground">6 Locations</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold">Jharkhand</h4>
                  <p className="text-muted-foreground">1 Location</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold">Uttar Pradesh</h4>
                  <p className="text-muted-foreground">1 Location</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold">West Bengal</h4>
                  <p className="text-muted-foreground">1 Location</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}