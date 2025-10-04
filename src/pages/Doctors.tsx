import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { GraduationCap, Stethoscope, Award, Calendar } from "lucide-react";

const Doctors = () => {
  const doctors = [
    {
      name: "Dr. Choul Riang",
      title: "Chief ENT Specialist & Founder",
      specialty: "General Otolaryngology",
      qualifications: "MD, FACS, Board Certified in Otolaryngology",
      experience: "25+ years",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=600&fit=crop",
      expertise: ["Ear Surgery", "Sinus Surgery", "Head & Neck Surgery"],
      bio: "Dr. Riang founded our hospital with a vision to provide world-class ENT care. He specializes in complex ear and sinus surgeries."
    },
    {
      name: "Dr. Sarah Mitchell",
      title: "Pediatric ENT Specialist",
      specialty: "Pediatric Otolaryngology",
      qualifications: "MD, PhD, Board Certified in Pediatric ENT",
      experience: "15+ years",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&h=600&fit=crop",
      expertise: ["Pediatric Ear Infections", "Tonsillectomy", "Airway Disorders"],
      bio: "Dr. Mitchell is dedicated to providing gentle, effective care for children with ENT conditions."
    },
    {
      name: "Dr. James Anderson",
      title: "Director of Audiology",
      specialty: "Audiology & Hearing Sciences",
      qualifications: "AuD, CCC-A, Board Certified Audiologist",
      experience: "18+ years",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=600&fit=crop",
      expertise: ["Hearing Loss", "Tinnitus Management", "Hearing Aids"],
      bio: "Dr. Anderson leads our audiology department, helping patients regain their hearing and quality of life."
    },
    {
      name: "Dr. Emily Chen",
      title: "Rhinology & Sinus Specialist",
      specialty: "Rhinology & Skull Base Surgery",
      qualifications: "MD, FACS, Fellowship Trained",
      experience: "12+ years",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop",
      expertise: ["Chronic Sinusitis", "Nasal Polyps", "Balloon Sinuplasty"],
      bio: "Dr. Chen specializes in advanced sinus treatments and minimally invasive procedures."
    },
    {
      name: "Dr. Michael Torres",
      title: "Voice & Swallowing Specialist",
      specialty: "Laryngology",
      qualifications: "MD, Board Certified, Fellowship Trained",
      experience: "14+ years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=600&fit=crop",
      expertise: ["Voice Disorders", "Swallowing Problems", "Vocal Cord Surgery"],
      bio: "Dr. Torres helps patients restore their voice and improve swallowing function."
    },
    {
      name: "Dr. Lisa Patel",
      title: "Head & Neck Surgeon",
      specialty: "Head & Neck Oncology",
      qualifications: "MD, FACS, Board Certified",
      experience: "16+ years",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=600&fit=crop",
      expertise: ["Thyroid Surgery", "Head & Neck Cancer", "Reconstructive Surgery"],
      bio: "Dr. Patel specializes in treating conditions affecting the head, neck, and thyroid."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              Our Medical Team
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Meet Our Expert Doctors
            </h1>
            <p className="text-lg text-muted-foreground">
              Board-certified specialists committed to providing exceptional ENT care
            </p>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {doctors.map((doctor, index) => (
              <Card key={index} className="hover-lift shadow-medium overflow-hidden group">
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={doctor.image}
                    alt={`Portrait of ${doctor.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-1">{doctor.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{doctor.title}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2 text-sm">
                      <Stethoscope className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{doctor.specialty}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <GraduationCap className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{doctor.qualifications}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">{doctor.experience} experience</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-semibold text-foreground mb-2">Areas of Expertise:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {doctor.expertise.map((area, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {doctor.bio}
                  </p>

                  <div className="flex gap-2">
                    <Button asChild className="flex-1" size="sm">
                      <Link to="/appointment">
                        <Calendar className="h-4 w-4 mr-2" />
                        Book
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="flex-1" size="sm">
                      <Link to={`/doctors/${doctor.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        View Profile
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Doctors */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Choose Our Specialists?
              </h2>
              <p className="text-lg text-muted-foreground">
                Our doctors bring unmatched expertise and compassionate care
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="shadow-soft">
                <CardContent className="p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-4">
                    <Award className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Board Certified</h3>
                  <p className="text-sm text-muted-foreground">
                    All our physicians are board certified in their specialties
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/10 mx-auto mb-4">
                    <GraduationCap className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Continuous Education</h3>
                  <p className="text-sm text-muted-foreground">
                    Committed to staying current with latest medical advances
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10 mx-auto mb-4">
                    <Stethoscope className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Patient-Focused</h3>
                  <p className="text-sm text-muted-foreground">
                    Dedicated to personalized care and positive outcomes
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="gradient-primary text-primary-foreground shadow-strong max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Meet Your Doctor?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Schedule your appointment with one of our specialists today
              </p>
              <Button asChild size="lg" variant="secondary" className="hover-lift">
                <Link to="/appointment">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
