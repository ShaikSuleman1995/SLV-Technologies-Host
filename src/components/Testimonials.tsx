import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Homeowner",
      content:
        "Excellent service! The team was professional, punctual, and installed our 4-camera system perfectly. The remote viewing app works flawlessly. Highly recommended!",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Retail Store Owner",
      content:
        "We've been using their services for 3 years now. Their AMC support is outstanding, and the system has never let us down. Great investment for our business security.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      role: "Apartment Complex Manager",
      content:
        "Installed 20+ cameras across our building. The team handled everything professionally, from planning to execution. The residents feel much safer now.",
      rating: 5,
    },
    {
      name: "Sneha Reddy",
      role: "Office Administrator",
      content:
        "Best decision we made for our office security. The remote monitoring feature is incredibly useful, and their 24/7 support gives us peace of mind.",
      rating: 5,
    },
  ];

  const trustedBrands = [
    "Hikvision",
    "Dahua",
    "CP Plus",
    "Honeywell",
    "Bosch",
    "Axis",
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Client <span className="text-gradient">Testimonials</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear what our clients say
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card border-border shadow-soft hover-lift transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                
                {/* Rating */}
                <div className="flex mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-4">
                  {testimonial.content}
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trusted Brands */}
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-8 text-muted-foreground">
            We Work With Trusted Brands
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {trustedBrands.map((brand, index) => (
              <div
                key={index}
                className="text-lg font-semibold text-muted-foreground/60 hover:text-primary transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
