import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Youtube } from "lucide-react";
import LocationMap from "./location-map";

const contactDetails = [
  { icon: Phone, text: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: Mail, text: "contact@estatevision.com", href: "mailto:contact@estatevision.com" },
  { icon: MapPin, text: "123 Visionary Ave, Innovation City, 456789" },
];

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", name: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", name: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", name: "Youtube" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="container">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Get In Touch
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We're here to help you find your dream property. Contact us for any inquiries or to schedule a visit.
        </p>
      </div>
      <Card className="overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <h3 className="font-headline text-2xl font-semibold mb-6 text-primary">Contact Information</h3>
            <div className="space-y-4 mb-8">
              {contactDetails.map((detail, index) => (
                <div key={index} className="flex items-center gap-4">
                  <detail.icon className="h-5 w-5 text-accent" />
                  {detail.href ? (
                    <a href={detail.href} className="text-foreground hover:underline">{detail.text}</a>
                  ) : (
                    <span className="text-foreground">{detail.text}</span>
                  )}
                </div>
              ))}
            </div>

            <h3 className="font-headline text-2xl font-semibold mb-4 text-primary">Subscribe to our Newsletter</h3>
            <form className="flex gap-2 mb-8">
              <Input type="email" placeholder="Enter your email" className="flex-grow" />
              <Button type="submit" variant="accent" className="bg-accent hover:bg-accent/90">
                <Send className="h-4 w-4" />
              </Button>
            </form>

            <h3 className="font-headline text-2xl font-semibold mb-4 text-primary">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Button key={social.name} asChild variant="outline" size="icon">
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
          <div className="min-h-[300px] lg:min-h-0 w-full">
            <LocationMap className="w-full h-full" />
          </div>
        </div>
      </Card>
    </section>
  );
}
