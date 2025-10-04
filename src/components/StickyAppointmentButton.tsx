import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyAppointmentButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fade-in">
      <Button
        asChild
        size="lg"
        className="gradient-primary shadow-strong hover-lift rounded-full h-14 px-6"
      >
        <Link to="/appointment" className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          <span className="hidden sm:inline">Book Appointment</span>
          <span className="sm:hidden">Book</span>
        </Link>
      </Button>
    </div>
  );
};

export default StickyAppointmentButton;
