import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How long does installation take?",
      answer:
        "Typically, a basic 4-camera system can be installed in 4-6 hours. Larger installations may take 1-2 days depending on the complexity and site requirements.",
    },
    {
      question: "Can I view cameras remotely on my phone?",
      answer:
        "Yes! All our systems come with mobile app support for both Android and iOS. You can view live feeds, playback recordings, and receive alerts from anywhere in the world.",
    },
    {
      question: "What is the warranty period?",
      answer:
        "We offer 1-3 years warranty depending on the package you choose. This covers hardware defects and manufacturing issues. AMC packages extend this coverage further.",
    },
    {
      question: "Do you provide AMC (Annual Maintenance Contract)?",
      answer:
        "Yes, we offer comprehensive AMC packages that include regular maintenance, priority support, free repairs, and system updates to ensure optimal performance.",
    },
    {
      question: "What types of cameras do you install?",
      answer:
        "We install various types including dome cameras, bullet cameras, PTZ cameras, and IP cameras. We work with trusted brands and recommend the best option based on your specific requirements.",
    },
    {
      question: "Is cloud storage available?",
      answer:
        "Yes, we offer both local DVR/NVR storage and cloud storage options. Cloud storage provides additional backup and allows access to recordings from anywhere.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We provide services across major cities and surrounding areas. Contact us to check if we cover your location or discuss remote installation possibilities.",
    },
    {
      question: "Can you upgrade my existing system?",
      answer:
        "Absolutely! We can upgrade your existing CCTV system with newer cameras, add more cameras, upgrade storage, or implement remote viewing capabilities.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 shadow-soft hover-lift transition-all"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
