import { Camera, Wrench, Shield, Monitor, Settings, Headphones } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Camera,
      title: "CCTV Installation",
      description: "Professional installation of HD and IP cameras with optimal coverage for your property.",
      features: ["Site Survey", "Optimal Placement", "Cable Management", "System Configuration"],
    },
    {
      icon: Settings,
      title: "Sales & Upgrades",
      description: "Latest security cameras and systems from trusted brands with expert recommendations.",
      features: ["Latest Technology", "Brand Options", "System Upgrades", "Scalable Solutions"],
    },
    {
      icon: Monitor,
      title: "Remote Monitoring",
      description: "Access your cameras from anywhere with secure cloud-based monitoring solutions.",
      features: ["Mobile App", "Cloud Storage", "Live Streaming", "Alert Notifications"],
    },
    {
      icon: Wrench,
      title: "Repairs & Maintenance",
      description: "Fast and reliable repair services with preventive maintenance packages.",
      features: ["Quick Response", "Genuine Parts", "System Testing", "Issue Resolution"],
    },
    {
      icon: Shield,
      title: "AMC Support",
      description: "Comprehensive annual maintenance contracts to keep your system running smoothly.",
      features: ["Regular Checkups", "Priority Support", "Free Repairs", "System Updates"],
    },
    {
      icon: Headphones,
      title: "24/7 Customer Support",
      description: "Round-the-clock technical support to ensure your security system is always operational.",
      features: ["Emergency Support", "Remote Assistance", "Expert Guidance", "Rapid Response"],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive security solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="bg-card border-border shadow-soft hover-lift transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/5 border border-primary/20 flex items-center justify-center mb-4 shadow-soft">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
