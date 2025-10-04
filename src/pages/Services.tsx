import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Ear, Wind, Stethoscope, Volume2, Baby } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: "ear",
      icon: Ear,
      title: "Ear Care & Treatment",
      description: "Comprehensive diagnosis and treatment for all ear-related conditions",
      conditions: [
        "Hearing Loss & Tinnitus",
        "Ear Infections (Otitis Media)",
        "Eardrum Perforation",
        "Balance Disorders & Vertigo",
        "Ear Wax Removal",
        "Chronic Ear Disease"
      ],
      treatments: [
        "Microscopic Ear Examination",
        "Tympanoplasty Surgery",
        "Mastoidectomy",
        "Stapedectomy",
        "Myringotomy & Tube Insertion"
      ]
    },
    {
      id: "nose",
      icon: Wind,
      title: "Nose & Sinus Care",
      description: "Advanced care for nasal and sinus disorders",
      conditions: [
        "Chronic Sinusitis",
        "Nasal Polyps",
        "Deviated Septum",
        "Allergic Rhinitis",
        "Nasal Congestion",
        "Loss of Smell"
      ],
      treatments: [
        "Endoscopic Sinus Surgery",
        "Septoplasty",
        "Turbinate Reduction",
        "Balloon Sinuplasty",
        "Rhinoplasty (Functional)",
        "Allergy Testing & Treatment"
      ]
    },
    {
      id: "throat",
      icon: Stethoscope,
      title: "Throat Care",
      description: "Expert treatment for throat and voice conditions",
      conditions: [
        "Tonsillitis & Adenoids",
        "Voice Disorders",
        "Swallowing Difficulties",
        "Sleep Apnea & Snoring",
        "Throat Infections",
        "Vocal Cord Lesions"
      ],
      treatments: [
        "Tonsillectomy & Adenoidectomy",
        "Voice Therapy",
        "Laryngoscopy",
        "Sleep Study & CPAP Management",
        "Microlaryngoscopy",
        "Thyroid & Parathyroid Surgery"
      ]
    },
    {
      id: "audiology",
      icon: Volume2,
      title: "Audiology Services",
      description: "Comprehensive hearing assessment and rehabilitation",
      conditions: [
        "Hearing Loss Assessment",
        "Tinnitus Evaluation",
        "Balance Testing",
        "Hearing Aid Fitting",
        "Central Auditory Processing",
        "Cochlear Implant Evaluation"
      ],
      treatments: [
        "Comprehensive Audiometry",
        "Tympanometry",
        "Hearing Aid Selection & Fitting",
        "Tinnitus Retraining Therapy",
        "Balance (VNG) Testing",
        "Custom Ear Protection"
      ]
    },
    {
      id: "pediatric",
      icon: Baby,
      title: "Pediatric ENT",
      description: "Specialized care for children's ear, nose, and throat needs",
      conditions: [
        "Recurrent Ear Infections",
        "Tonsil & Adenoid Issues",
        "Pediatric Hearing Loss",
        "Airway Disorders",
        "Speech Development Issues",
        "Congenital Abnormalities"
      ],
      treatments: [
        "Child-Friendly Examinations",
        "Pediatric Tonsillectomy",
        "Ear Tube Placement",
        "Pediatric Hearing Tests",
        "Airway Evaluation",
        "Minimally Invasive Procedures"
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
              Our Services
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Comprehensive ENT Care
            </h1>
            <p className="text-lg text-muted-foreground">
              From diagnosis to treatment, we offer complete care for all ear, nose, and throat conditions
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <Card className="hover-lift shadow-medium">
                  <CardHeader className="border-b bg-muted/20">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl md:text-3xl mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-base">{service.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                          Conditions We Treat
                        </h3>
                        <ul className="space-y-2">
                          {service.conditions.map((condition, i) => (
                            <li key={i} className="flex items-start gap-2 text-muted-foreground">
                              <span className="text-primary mt-1.5">•</span>
                              <span>{condition}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                          Treatments & Procedures
                        </h3>
                        <ul className="space-y-2">
                          {service.treatments.map((treatment, i) => (
                            <li key={i} className="flex items-start gap-2 text-muted-foreground">
                              <span className="text-secondary mt-1.5">•</span>
                              <span>{treatment}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row gap-4">
                      <Button asChild className="gradient-primary">
                        <Link to="/appointment">Book Appointment</Link>
                      </Button>
                      <Button asChild variant="outline">
                        <Link to="/contact">Ask a Question</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our expert team is here to help. Contact us for a consultation and we'll guide you to the right care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="gradient-primary">
                <Link to="/appointment">Schedule Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
