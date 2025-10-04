import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Target, Users, Award, GraduationCap, Stethoscope } from "lucide-react";

const About = () => {
  const doctors = [
    {
      name: "Dr. Choul Riang",
      title: "Chief ENT Specialist",
      specialty: "Otolaryngology",
      qualifications: "MD, FACS, Board Certified",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. Sarah Mitchell",
      title: "Pediatric ENT Specialist",
      specialty: "Pediatric Otolaryngology",
      qualifications: "MD, PhD, Board Certified",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. James Anderson",
      title: "Audiology Director",
      specialty: "Audiology & Hearing",
      qualifications: "AuD, CCC-A",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. Emily Chen",
      title: "Rhinology Specialist",
      specialty: "Sinus & Nasal Disorders",
      qualifications: "MD, FACS",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and dignity"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to the highest standards of medical care"
    },
    {
      icon: Users,
      title: "Patient-Centered",
      description: "Your health and comfort are our top priorities"
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Utilizing cutting-edge technology and treatment methods"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              About Us
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Dedicated to Your ENT Health
            </h1>
            <p className="text-lg text-muted-foreground">
              For over two decades, we've been providing exceptional ear, nose, and throat care to our community
            </p>
          </div>
        </div>
      </section>

      {/* Mission & History */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground mb-4">
                  To provide comprehensive, compassionate, and cutting-edge ENT care that improves the quality of life for every patient we serve.
                </p>
                <p className="text-muted-foreground">
                  We believe in treating the whole person, not just the condition, with a focus on prevention, education, and personalized treatment plans.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Our History</h2>
                <p className="text-muted-foreground mb-4">
                  Founded in 2003 by Dr. Choul Riang, our hospital has grown from a small practice to a leading ENT care center.
                </p>
                <p className="text-muted-foreground">
                  With state-of-the-art facilities and a team of renowned specialists, we continue to set the standard for excellence in otolaryngology care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="hover-lift shadow-soft">
                <CardContent className="p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20">
              Our Team
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Specialists
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Board-certified experts committed to your health and well-being
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {doctors.map((doctor, index) => (
              <Card key={index} className="hover-lift shadow-soft overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={`Portrait of ${doctor.name}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{doctor.name}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{doctor.title}</p>
                  <div className="space-y-1 mb-4">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Stethoscope className="h-4 w-4" />
                      {doctor.specialty}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      {doctor.qualifications}
                    </p>
                  </div>
                  <Button asChild variant="outline" className="w-full" size="sm">
                    <Link to={`/doctors/${doctor.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      View Profile
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link to="/doctors">View All Doctors</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-20 bg-trust-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              Accreditations & Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Joint Commission</h3>
                  <p className="text-sm text-muted-foreground">Accredited Healthcare Facility</p>
                </CardContent>
              </Card>
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Board Certified</h3>
                  <p className="text-sm text-muted-foreground">All Physicians Are Board Certified</p>
                </CardContent>
              </Card>
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Excellence Award</h3>
                  <p className="text-sm text-muted-foreground">Patient Safety & Quality Care</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
