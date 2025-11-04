import { Award, Clock, DollarSign, Users, CheckCircle2, Shield } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "Certified Technicians",
      description: "Our team consists of highly trained and certified security professionals with years of experience.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support and emergency services to ensure your security is never compromised.",
    },
    {
      icon: Shield,
      title: "Secure Remote Access",
      description: "Enterprise-grade encryption and secure protocols for safe remote monitoring of your premises.",
    },
    {
      icon: DollarSign,
      title: "Competitive Pricing",
      description: "Best value for money with transparent pricing and no hidden costs. Quality security that fits your budget.",
    },
    {
      icon: Users,
      title: "5000+ Happy Clients",
      description: "Trusted by thousands of homes, businesses, and enterprises across the region.",
    },
    {
      icon: CheckCircle2,
      title: "Quality Guarantee",
      description: "We use only premium equipment from trusted brands and provide comprehensive warranties.",
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why <span className="text-gradient">Choose Us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the difference of working with security experts
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/5 border-2 border-primary/20 flex items-center justify-center mb-4 group-hover:border-primary group-hover:bg-primary/10 group-hover:shadow-soft transition-all duration-300">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
