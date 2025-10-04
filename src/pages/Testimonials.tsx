import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Jennifer Martinez",
      location: "New York, NY",
      treatment: "Sinus Surgery",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      text: "After years of chronic sinus issues, Dr. Riang performed endoscopic sinus surgery that changed my life. I can finally breathe freely again! The entire team was professional, caring, and made me feel comfortable throughout the process.",
      date: "March 2025"
    },
    {
      name: "Robert Thompson",
      location: "Boston, MA",
      treatment: "Hearing Loss Treatment",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      text: "Dr. Anderson's expertise in audiology is outstanding. He fitted me with hearing aids that have dramatically improved my quality of life. I can now enjoy conversations with my grandchildren without asking them to repeat themselves.",
      date: "February 2025"
    },
    {
      name: "Maria Garcia",
      location: "Los Angeles, CA",
      treatment: "Pediatric ENT Care",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
      text: "Dr. Mitchell was wonderful with my son who had recurrent ear infections. She explained everything clearly and made him feel at ease. After the tube placement, he hasn't had a single infection. We're so grateful!",
      date: "January 2025"
    },
    {
      name: "David Chen",
      location: "San Francisco, CA",
      treatment: "Voice Therapy",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      text: "As a professional singer, vocal issues were devastating. Dr. Torres diagnosed and treated my vocal cord condition with precision. His expertise saved my career. The voice therapy program was comprehensive and effective.",
      date: "December 2024"
    },
    {
      name: "Sarah Williams",
      location: "Chicago, IL",
      treatment: "Thyroid Surgery",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
      text: "Dr. Patel performed my thyroid surgery with incredible skill. The scar is barely visible, and the recovery was much smoother than I expected. Her bedside manner and attention to detail are exceptional.",
      date: "November 2024"
    },
    {
      name: "Michael Brown",
      location: "Houston, TX",
      treatment: "Sleep Apnea Treatment",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "Dr. Chen's treatment for my sleep apnea has been life-changing. I sleep better, have more energy, and my overall health has improved. The team was supportive throughout the entire treatment process.",
      date: "October 2024"
    }
  ];

  const stats = [
    { value: "5,000+", label: "Successful Treatments" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "98%", label: "Patient Satisfaction" },
    { value: "20+", label: "Years of Service" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              Patient Stories
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              What Our Patients Say
            </h1>
            <p className="text-lg text-muted-foreground">
              Real stories from real patients about their experiences at Dr. Choul Riang ENT Hospital
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-trust-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="shadow-soft text-center">
                <CardContent className="p-6">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <Card className="shadow-strong border-none">
                      <CardContent className="p-8 md:p-12">
                        <div className="flex flex-col items-center text-center">
                          <Quote className="h-12 w-12 text-primary/20 mb-6" />
                          
                          <div className="flex gap-1 mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                            ))}
                          </div>

                          <p className="text-lg md:text-xl text-foreground mb-8 italic max-w-3xl">
                            "{testimonial.text}"
                          </p>

                          <div className="flex flex-col items-center">
                            <Avatar className="h-16 w-16 mb-4">
                              <AvatarImage src={testimonial.image} alt={testimonial.name} />
                              <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <h3 className="font-semibold text-foreground text-lg">{testimonial.name}</h3>
                            <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                            <Badge variant="secondary" className="mt-2">
                              {testimonial.treatment}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-2">{testimonial.date}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 md:-left-12" />
              <CarouselNext className="right-0 md:-right-12" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              More Success Stories
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover-lift shadow-soft">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-4">
                      "{testimonial.text}"
                    </p>

                    <div className="flex items-center gap-3 pt-4 border-t">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm text-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.treatment}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="gradient-primary text-primary-foreground shadow-strong max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Your Success Story?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Join thousands of satisfied patients who have experienced exceptional ENT care
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/appointment"
                  className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/90 font-medium transition-colors hover-lift"
                >
                  Book Your Appointment
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-white/10 border border-white/20 text-white hover:bg-white/20 font-medium transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
