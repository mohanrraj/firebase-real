import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Gem, Eye, HeartHandshake } from "lucide-react";

const profileItems = [
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be the most trusted and innovative real estate developer, transforming landscapes and creating sustainable communities that inspire a better quality of life for all.",
  },
  {
    icon: Gem,
    title: "Our Mission",
    description: "To deliver exceptional, high-quality residential and commercial properties through a commitment to architectural excellence, integrity, and unparalleled customer service.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    description: "We are guided by integrity, quality, innovation, and customer satisfaction. We believe in building lasting relationships based on trust and transparency.",
  },
];

export default function CorporateProfile() {
  return (
    <section className="container">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Our Guiding Principles
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          The foundation of our company is built on a strong commitment to our vision, mission, and values.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {profileItems.map((item, index) => (
          <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto w-fit p-4 bg-primary text-primary-foreground rounded-full mb-4">
                <item.icon className="h-8 w-8" />
              </div>
              <CardTitle className="font-headline text-2xl text-primary">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
