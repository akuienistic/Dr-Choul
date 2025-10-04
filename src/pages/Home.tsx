import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Phone, Stethoscope, Ear, Wind, Users, Award, Shield, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Home = () => {
  const services = [
    {
      icon: Ear,
      title: "Ear Care",
      description: "Comprehensive diagnosis and treatment for all ear conditions",
      link: "/services#ear"
    },
    {
      icon: Wind,
      title: "Nose & Sinus",
      description: "Advanced care for nasal and sinus disorders",
      link: "/services#nose"
    },
    {
      icon: Stethoscope,
      title: "Throat Care",
      description: "Expert treatment for throat and voice conditions",
      link: "/services#throat"
    },
    {
      icon: Users,
      title: "Pediatric ENT",
      description: "Specialized care for children's ENT needs",
      link: "/services#pediatric"
    }
  ];

  const trustMarkers = [
    { icon: Award, text: "Joint Commission Accredited" },
    { icon: Shield, text: "Board Certified Specialists" },
    { icon: Star, text: "20+ Years of Excellence" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 animate-fade-in overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="Modern medical facility" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/80"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/20">
              Leading ENT Care Provider
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
              Expert Care for Your
              <span className="block text-primary">Ear, Nose & Throat Health</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience compassionate, state-of-the-art ENT care from our team of board-certified specialists. Your health is our priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="gradient-primary hover-lift w-full sm:w-auto">
                <Link to="/appointment" className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Book Appointment
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <a href="tel:+1234567890" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Contact
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Markers */}
      <section className="py-12 bg-trust-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {trustMarkers.map((marker, index) => (
              <Card key={index} className="border-none shadow-soft hover-lift">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <marker.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-medium text-foreground">{marker.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20">
              Our Specialties
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive ENT Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From routine check-ups to advanced surgical procedures, we offer complete care for all ENT conditions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover-lift shadow-soft border-border/50">
                <CardContent className="p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <a href={service.link} className="text-primary font-medium hover:underline inline-flex items-center gap-1">
                    Learn More
                    <span aria-hidden="true">→</span>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Choose Dr. Choul Riang ENT Hospital?
              </h2>
              <p className="text-lg text-muted-foreground">
                Your health deserves the very best care
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Expert Specialists</h3>
                  <p className="text-muted-foreground">
                    Our team of board-certified ENT specialists brings decades of combined experience
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 flex-shrink-0">
                  <Stethoscope className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Advanced Technology</h3>
                  <p className="text-muted-foreground">
                    State-of-the-art diagnostic and treatment equipment for optimal outcomes
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 flex-shrink-0">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Patient-Centered Care</h3>
                  <p className="text-muted-foreground">
                    Personalized treatment plans tailored to your unique needs and concerns
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Trusted Results</h3>
                  <p className="text-muted-foreground">
                    Thousands of successful treatments and satisfied patients over the years
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="gradient-primary text-primary-foreground shadow-strong">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Take Control of Your ENT Health?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Schedule your appointment today and experience the difference expert care makes
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary" className="hover-lift">
                  <Link to="/appointment">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
