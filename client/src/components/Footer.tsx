import { Link } from "wouter";
import { Shield, Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Team", href: "#team" },
    { name: "Gallery", href: "#gallery" },
    { name: "Locations", href: "#locations" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    "Armed Security",
    "Unarmed Security",
    "VIP Protection",
    "Surveillance & Monitoring",
    "Facility Management",
    "Security Audits"
  ];

  const certifications = [
    "PASARA 2005",
    "ISO 45001:2018",
    "GST Registered",
    "EPF & ESIC",
    "CAPSI Member",
    "MSME Certified"
  ];

  const handleLinkClick = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-bold text-lg">NCSS</h3>
                <p className="text-xs text-muted-foreground">Security Services</p>
              </div>
            </div>
            <h4 className="font-semibold mb-2">Navjawan Commando Security Services</h4>
            <p className="text-sm text-muted-foreground mb-4">
              The Total Protection Solution - Professional security services with ex-army 
              trained personnel serving government, private, and semi-government sectors.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                9097806695, 9162376522
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                ncss.rkgroupdlm@gmail.com
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-sm text-muted-foreground">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications & Contact */}
          <div>
            <h3 className="font-semibold mb-4">Certifications</h3>
            <div className="flex flex-wrap gap-1 mb-6">
              {certifications.map((cert) => (
                <span 
                  key={cert} 
                  className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground"
                >
                  {cert}
                </span>
              ))}
            </div>
            
            <h4 className="font-semibold mb-2">Head Office</h4>
            <p className="text-sm text-muted-foreground flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>
                Near Petrol Pump, AT-Rattubigha<br />
                Dalmiyanagar, Rohtas (Bihar) 821305
              </span>
            </p>
          </div>
        </div>

        <Separator />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <p>© 2024 Navjawan Commando Security Services Pvt. Ltd. (OPC). All rights reserved.</p>
            <p className="text-xs mt-1">
              Registered under PASARA 2005 | CIN: U93000BR2014OPC022665
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={scrollToTop}
              data-testid="button-back-to-top"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}