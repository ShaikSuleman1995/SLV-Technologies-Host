import { Phone, MapPin, Wrench, CheckCircle } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: Phone,
      title: "Contact Us",
      description: "Get in touch via phone, WhatsApp, or our contact form for a free consultation.",
    },
    {
      icon: MapPin,
      title: "Site Survey",
      description: "Our experts visit your location to assess security needs and recommend optimal solutions.",
    },
    {
      icon: Wrench,
      title: "Installation",
      description: "Professional installation with minimal disruption. Clean cable management and setup.",
    },
    {
      icon: CheckCircle,
      title: "Go Live",
      description: "System testing, staff training, and handover. We ensure everything works perfectly.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, transparent process from consultation to installation
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 transform -translate-y-1/2"></div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="relative flex flex-col items-center text-center animate-fade-in-up"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    {/* Step Number */}
                    <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center font-bold text-lg z-10 shadow-soft">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div className="w-20 h-20 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center mb-4 hover:border-primary hover:shadow-medium transition-all duration-300 relative z-10 shadow-soft">
                      <Icon className="h-10 w-10 text-primary" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
