import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FileText, HelpCircle, Download, BookOpen } from "lucide-react";

const Resources = () => {
  const faqs = [
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring your insurance card, a valid photo ID, a list of current medications, any relevant medical records, and a list of questions you'd like to discuss with your doctor. If you've had previous ENT treatments, imaging studies, or hearing tests, please bring those results as well."
    },
    {
      question: "How do I prepare for an ENT examination?",
      answer: "For most ENT examinations, no special preparation is needed. However, avoid wearing heavy makeup around the nose and eyes. If you're having a hearing test, avoid loud noise exposure for 24 hours beforehand. For specific procedures, your doctor will provide detailed preparation instructions."
    },
    {
      question: "Will my insurance cover ENT treatments?",
      answer: "We accept most major insurance plans. Coverage varies depending on your specific plan and the treatment required. Our billing department will verify your benefits before your appointment and discuss any out-of-pocket costs with you. We recommend contacting your insurance provider to understand your coverage."
    },
    {
      question: "How long does a typical ENT appointment last?",
      answer: "Initial consultations typically last 45-60 minutes, allowing time for a thorough examination and discussion. Follow-up appointments are usually 15-30 minutes. Procedures may take longer, and our staff will inform you of the expected duration when scheduling."
    },
    {
      question: "What are common signs I should see an ENT specialist?",
      answer: "You should consider seeing an ENT specialist if you experience persistent ear pain, hearing loss, chronic sinus infections, difficulty swallowing, persistent sore throat, voice changes lasting more than two weeks, balance issues, or chronic nasal congestion. If symptoms persist for more than 2-3 weeks, schedule an appointment."
    },
    {
      question: "Do you treat children?",
      answer: "Yes! Dr. Sarah Mitchell specializes in pediatric ENT care. We have experience treating children of all ages, from infants to teenagers, for conditions like ear infections, tonsil and adenoid issues, and hearing problems. Our child-friendly approach ensures a comfortable experience."
    },
    {
      question: "What is the recovery time for common ENT procedures?",
      answer: "Recovery times vary by procedure. Ear tube placement typically requires 1-2 days, tonsillectomy 10-14 days, sinus surgery 1-2 weeks, and septoplasty 1-2 weeks. Your doctor will provide specific recovery instructions and timeline based on your procedure."
    },
    {
      question: "Can I get a same-day appointment for urgent issues?",
      answer: "We reserve time slots each day for urgent cases. If you're experiencing severe symptoms like sudden hearing loss, severe ear pain, or difficulty breathing, call our office immediately. For true medical emergencies, please call 911 or visit the nearest emergency room."
    }
  ];

  const resources = [
    {
      title: "Patient Forms",
      description: "Download and complete forms before your visit",
      icon: FileText,
      items: [
        "New Patient Registration Form",
        "Medical History Form",
        "Insurance Information Form",
        "HIPAA Privacy Notice"
      ]
    },
    {
      title: "Educational Materials",
      description: "Learn more about ENT conditions and treatments",
      icon: BookOpen,
      items: [
        "Understanding Hearing Loss",
        "Chronic Sinusitis Guide",
        "Tonsil and Adenoid Information",
        "Allergy Management Tips"
      ]
    },
    {
      title: "Pre & Post-Op Instructions",
      description: "Guidelines for surgical procedures",
      icon: Download,
      items: [
        "Pre-Operative Instructions",
        "Post-Operative Care Guidelines",
        "Medication Instructions",
        "What to Expect After Surgery"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              Patient Resources
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Information & Support
            </h1>
            <p className="text-lg text-muted-foreground">
              Access helpful resources, FAQs, and educational materials to support your ENT health journey
            </p>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-4">
                <HelpCircle className="h-8 w-8 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Frequently Asked Questions
                </h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Find answers to common questions about our services and treatments
              </p>
            </div>

            <Card className="shadow-medium">
              <CardContent className="p-6 md:p-8">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Download Resources
              </h2>
              <p className="text-lg text-muted-foreground">
                Access forms, guides, and educational materials
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {resources.map((resource, index) => (
                <Card key={index} className="hover-lift shadow-soft">
                  <CardHeader className="border-b bg-muted/20">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <resource.icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{resource.title}</CardTitle>
                    </div>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="space-y-3">
                      {resource.items.map((item, i) => (
                        <li key={i}>
                          <a
                            href="#"
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                          >
                            <Download className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
                            <span>{item}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Health Tips */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              ENT Health Tips
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3 text-lg">Ear Health</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Never insert cotton swabs deep into the ear canal</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Protect ears from loud noises with earplugs</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Dry ears thoroughly after swimming</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Get regular hearing checks, especially after age 50</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3 text-lg">Nose & Sinus Health</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-secondary">•</span>
                      <span>Use a humidifier to prevent nasal dryness</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-secondary">•</span>
                      <span>Stay hydrated to keep mucus thin</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-secondary">•</span>
                      <span>Consider saline nasal rinses for congestion</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-secondary">•</span>
                      <span>Avoid allergens and irritants when possible</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3 text-lg">Throat Health</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>Stay hydrated to keep throat tissues moist</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>Avoid smoking and secondhand smoke</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>Rest your voice when it feels strained</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>Treat acid reflux to prevent throat irritation</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3 text-lg">General ENT Wellness</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Schedule regular check-ups with your ENT specialist</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Maintain good hand hygiene to prevent infections</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Get adequate sleep for immune system health</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Eat a balanced diet rich in vitamins and minerals</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team is here to help. Contact us for personalized answers to your ENT health questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 font-medium transition-colors hover-lift"
              >
                Contact Us
              </a>
              <a
                href="/appointment"
                className="inline-flex items-center justify-center h-11 px-8 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground font-medium transition-colors"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
