import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActivePath = (path: string) => location.pathname === path;

  const services = [
    { title: "Ear Care", href: "/services#ear", description: "Comprehensive ear treatment and diagnosis" },
    { title: "Nose Care", href: "/services#nose", description: "Expert nasal and sinus care" },
    { title: "Throat Care", href: "/services#throat", description: "Advanced throat condition treatment" },
    { title: "Audiology", href: "/services#audiology", description: "Hearing assessment and solutions" },
    { title: "Pediatric ENT", href: "/services#pediatric", description: "Specialized care for children" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-xl font-bold text-primary-foreground">DR</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-foreground">Dr. Choul Riang</span>
              <p className="text-xs text-muted-foreground">ENT Hospital</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link to="/" className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${isActivePath('/') ? 'text-primary' : 'text-foreground'}`}>
                    Home
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link to="/about" className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${isActivePath('/about') ? 'text-primary' : 'text-foreground'}`}>
                    About
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 bg-popover">
                      {services.map((service) => (
                        <li key={service.title}>
                          <NavigationMenuLink asChild>
                            <a
                              href={service.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">{service.title}</div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {service.description}
                              </p>
                            </a>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link to="/doctors" className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${isActivePath('/doctors') ? 'text-primary' : 'text-foreground'}`}>
                    Doctors
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link to="/resources" className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${isActivePath('/resources') ? 'text-primary' : 'text-foreground'}`}>
                    Resources
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link to="/testimonials" className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${isActivePath('/testimonials') ? 'text-primary' : 'text-foreground'}`}>
                    Testimonials
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link to="/contact" className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${isActivePath('/contact') ? 'text-primary' : 'text-foreground'}`}>
                    Contact
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" asChild>
                <a href="tel:+1234567890" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span className="hidden lg:inline">Emergency</span>
                </a>
              </Button>
              <Button size="sm" asChild className="gradient-primary">
                <Link to="/appointment" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="flex md:hidden items-center space-x-2">
            <Button variant="outline" size="sm" asChild>
              <a href="tel:+1234567890">
                <Phone className="h-4 w-4" />
              </a>
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-8">
                  <Link
                    to="/"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    to="/services"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Services
                  </Link>
                  <Link
                    to="/doctors"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Doctors
                  </Link>
                  <Link
                    to="/resources"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Resources
                  </Link>
                  <Link
                    to="/testimonials"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Testimonials
                  </Link>
                  <Link
                    to="/contact"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact
                  </Link>
                  <Button asChild className="w-full gradient-primary mt-4">
                    <Link to="/appointment" onClick={() => setIsOpen(false)}>
                      <Calendar className="mr-2 h-4 w-4" />
                      Book Appointment
                    </Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
