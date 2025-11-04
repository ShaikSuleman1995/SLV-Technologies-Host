import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹15,999",
      description: "Perfect for small homes and apartments",
      features: [
        "2 HD Cameras (1080p)",
        "4-Channel DVR",
        "500GB Storage",
        "Basic Installation",
        "1 Year Warranty",
        "Remote Viewing App",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "₹29,999",
      description: "Ideal for homes and small businesses",
      features: [
        "4 HD Cameras (1080p)",
        "8-Channel DVR",
        "1TB Storage",
        "Professional Installation",
        "2 Years Warranty",
        "Remote Viewing App",
        "Night Vision (30m)",
        "Free AMC (6 months)",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For offices and large commercial spaces",
      features: [
        "Unlimited IP Cameras",
        "NVR with Analytics",
        "Cloud Storage Options",
        "Premium Installation",
        "3 Years Warranty",
        "24/7 Monitoring",
        "Advanced Analytics",
        "Dedicated Support",
        "Free AMC (1 year)",
      ],
      popular: false,
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Flexible <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect security package for your needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-card border-border hover-lift transition-all duration-300 animate-fade-in-up ${
                plan.popular ? "border-primary shadow-medium scale-105" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-primary mb-2">{plan.price}</div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  className="w-full"
                  size="lg"
                  onClick={scrollToContact}
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground mt-12">
          * All prices are indicative. Final pricing may vary based on site requirements and customization.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
