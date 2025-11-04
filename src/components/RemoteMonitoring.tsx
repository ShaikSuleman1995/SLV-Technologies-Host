import { Monitor, Smartphone, Cloud, Bell, Shield, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import remoteMonitoringImage from "@/assets/remote-monitoring.jpg";

const RemoteMonitoring = () => {
  const features = [
    {
      icon: Smartphone,
      title: "Mobile Access",
      description: "View live feeds and recordings on your smartphone from anywhere",
    },
    {
      icon: Cloud,
      title: "Cloud Backup",
      description: "Secure cloud storage ensures your footage is always safe",
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description: "Get real-time notifications for motion detection and events",
    },
    {
      icon: Lock,
      title: "Encrypted Connections",
      description: "Bank-grade encryption protects your privacy and data",
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
              <Monitor className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Advanced Technology</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Remote Monitoring
              <br />
              <span className="glow-cyan">From Anywhere</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              Stay connected to your property 24/7 with our advanced remote monitoring solutions. 
              Access live camera feeds, receive instant alerts, and review recordings from your smartphone, 
              tablet, or computer - no matter where you are in the world.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" onClick={scrollToContact}>
                Get Remote Access Setup
              </Button>
              <Button variant="hero-outline" size="lg">
                <Shield className="mr-2 h-5 w-5" />
                Learn More
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="animate-fade-in-up lg:order-first" style={{ animationDelay: "200ms" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl"></div>
              <img
                src={remoteMonitoringImage}
                alt="Remote CCTV Monitoring Dashboard"
                className="relative rounded-2xl border-2 border-primary/30 shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RemoteMonitoring;
