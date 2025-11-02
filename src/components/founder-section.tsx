import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import FounderDetailsDialog from "./founder-details-dialog";

export default function FounderSection() {
  const founderImage = PlaceHolderImages.find((img) => img.id === "founder")!;
  const shortBio =
    "John Doe is a visionary entrepreneur with over 20 years of experience in the real estate industry. His passion for creating iconic structures and sustainable communities has been the driving force behind Estate Vision's success. With a keen eye for detail and an unwavering commitment to quality, John has led the company to new heights, delivering landmark projects that redefine urban living.";

  return (
    <section id="founder" className="container">
      <Card className="overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[400px] md:min-h-[500px]">
            <Image
              src={founderImage.imageUrl}
              alt={founderImage.description}
              fill
              className="object-cover"
              data-ai-hint={founderImage.imageHint}
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Founder
            </h2>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              {shortBio.substring(0, 200)}...
            </p>
            <FounderDetailsDialog shortBio={shortBio} />
          </div>
        </div>
      </Card>
    </section>
  );
}
