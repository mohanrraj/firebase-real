import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const ongoingProjects = PlaceHolderImages.filter(img => img.id.startsWith('ongoing-'));

export default function OngoingProjectsMarquee() {
  const allImages = [...ongoingProjects, ...ongoingProjects]; // Duplicate for seamless loop

  return (
    <section id="ongoing-projects" className="py-12 md:py-20 bg-secondary overflow-hidden">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                In the Spotlight
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                A glimpse into the future we are building.
            </p>
        </div>
      <div className="relative w-full">
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {allImages.map((project, index) => (
            <div key={index} className="w-[300px] md:w-[400px] h-auto aspect-video mx-2 flex-shrink-0">
              <Image
                src={project.imageUrl}
                alt={project.description}
                width={400}
                height={225}
                className="w-full h-full object-cover rounded-lg shadow-lg"
                data-ai-hint={project.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
