import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="container">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Our Masterpieces
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore our portfolio of successfully completed projects that stand as a testament to our commitment to excellence.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {projects.slice(0, 10).map((project) => (
          <Card key={project.id} className="overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="relative">
              <Image
                src={project.image.imageUrl}
                alt={project.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={project.image.imageHint}
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="font-headline text-xl font-semibold text-white truncate">{project.title}</h3>
              </div>
            </div>
            <CardContent className="p-4 flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button asChild className="w-full" variant="outline">
                <Link href={`/projects/${project.id}`}>
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
