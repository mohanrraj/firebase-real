import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

const aboutPoints = [
  "Commitment to Quality",
  "Innovative Designs",
  "Sustainable Construction",
  "Customer-Centric Approach",
  "Prime Locations",
  "Transparent Dealings",
  "On-Time Delivery",
  "Modern Amenities",
];

export default function AboutUsSection() {
  return (
    <section id="about-us" className="bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Why Choose Estate Vision
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We are dedicated to building more than just homes; we build trust, relationships, and dreams.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutPoints.map((point, index) => (
            <div key={index} className="relative p-1 bg-gradient-to-br from-primary via-accent to-primary rounded-lg shadow-lg">
              <Card className="h-full bg-background/80 backdrop-blur-sm">
                <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 mb-4 bg-primary text-primary-foreground rounded-full">
                        <Check className="w-6 h-6"/>
                    </div>
                    <h3 className="text-lg font-semibold text-primary">{point}</h3>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
