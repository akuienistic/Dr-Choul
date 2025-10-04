import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, FileText } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const Appointment = () => {
  const [date, setDate] = useState<Date>();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Appointment Request Submitted",
      description: "We'll contact you shortly to confirm your appointment.",
    });
  };

  const doctors = [
    "Dr. Choul Riang - General ENT",
    "Dr. Sarah Mitchell - Pediatric ENT",
    "Dr. James Anderson - Audiology",
    "Dr. Emily Chen - Rhinology",
    "Dr. Michael Torres - Laryngology",
    "Dr. Lisa Patel - Head & Neck"
  ];

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              Book Appointment
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Schedule Your Visit
            </h1>
            <p className="text-lg text-muted-foreground">
              Take the first step towards better ENT health. Book your appointment with our specialists today.
            </p>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-strong">
              <CardHeader className="border-b bg-muted/20">
                <CardTitle className="text-2xl">Appointment Request Form</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll contact you to confirm your appointment
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      Personal Information
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input 
                          id="firstName" 
                          placeholder="John" 
                          required 
                          aria-required="true"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input 
                          id="lastName" 
                          placeholder="Doe" 
                          required 
                          aria-required="true"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          Email *
                        </Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="john.doe@example.com" 
                          required 
                          aria-required="true"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Phone *
                        </Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="+1 (234) 567-8900" 
                          required 
                          aria-required="true"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                      <Input 
                        id="dateOfBirth" 
                        type="date" 
                        required 
                        aria-required="true"
                      />
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div className="space-y-4 pt-6 border-t">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5 text-primary" />
                      Appointment Details
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="doctor">Preferred Doctor *</Label>
                      <Select required>
                        <SelectTrigger id="doctor" aria-label="Select a doctor">
                          <SelectValue placeholder="Select a doctor" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover z-50">
                          {doctors.map((doctor) => (
                            <SelectItem key={doctor} value={doctor}>
                              {doctor}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Preferred Date *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                              )}
                              aria-label="Select appointment date"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 pointer-events-auto bg-popover z-50" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                              disabled={(date) => date < new Date()}
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="time" className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Preferred Time *
                        </Label>
                        <Select required>
                          <SelectTrigger id="time" aria-label="Select appointment time">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent className="bg-popover z-50">
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reason">Reason for Visit *</Label>
                      <Select required>
                        <SelectTrigger id="reason" aria-label="Select reason for visit">
                          <SelectValue placeholder="Select reason for visit" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover z-50">
                          <SelectItem value="ear">Ear Problems</SelectItem>
                          <SelectItem value="nose">Nose/Sinus Issues</SelectItem>
                          <SelectItem value="throat">Throat Concerns</SelectItem>
                          <SelectItem value="hearing">Hearing Loss/Tinnitus</SelectItem>
                          <SelectItem value="pediatric">Pediatric ENT</SelectItem>
                          <SelectItem value="followup">Follow-up Visit</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes" className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Additional Notes (Optional)
                      </Label>
                      <Textarea
                        id="notes"
                        placeholder="Please describe your symptoms or any additional information..."
                        className="min-h-[100px]"
                        aria-label="Additional notes about your appointment"
                      />
                    </div>
                  </div>

                  {/* Insurance */}
                  <div className="space-y-4 pt-6 border-t">
                    <h3 className="text-lg font-semibold text-foreground">Insurance Information</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="insurance">Insurance Provider (Optional)</Label>
                      <Input 
                        id="insurance" 
                        placeholder="e.g., Blue Cross, United Healthcare" 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="policyNumber">Policy Number (Optional)</Label>
                      <Input 
                        id="policyNumber" 
                        placeholder="Enter your policy number" 
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t">
                    <Button type="submit" size="lg" className="w-full gradient-primary hover-lift">
                      <CalendarIcon className="mr-2 h-5 w-5" />
                      Request Appointment
                    </Button>
                    <p className="text-sm text-muted-foreground text-center mt-4">
                      * Required fields. We'll contact you within 24 hours to confirm your appointment.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3">Before Your Visit</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Bring your insurance card and ID</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>List of current medications</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Arrive 15 minutes early for paperwork</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3">Need Help?</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Call us: +1 (234) 567-8900</span>
                    </li>
                    <li className="flex gap-2">
                      <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Email: appointments@drchoulriang.com</span>
                    </li>
                    <li className="flex gap-2">
                      <Clock className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>Mon-Fri: 8 AM - 6 PM</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;
